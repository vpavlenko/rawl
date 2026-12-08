import {
  createTimeSliderStore,
  EMPTY_TIME_SLIDER_DATA,
} from "./timeSliderData";
import SnippetTimeSliderData from "./SnippetTimeSliderData";
import { snapFirstMeasureSeek } from "./rawl/firstMeasureSeek";
import { readTransposeSettings, saveTransposeSettings } from "./transposeStorage";
import autoBindReact from "auto-bind/react";
import { initializeApp as firebaseInitializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  User,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  Firestore,
  collection,
  getDocs,
  deleteDoc,
  deleteField,
  FieldPath,
  updateDoc,
  doc,
  getDoc,
  getFirestore,
  setDoc,
} from "firebase/firestore/lite";
import clamp from "lodash/clamp";
import md5 from "md5";
import path from "path";
import queryString from "querystring";
import React from "react";
import { bindPlaybackKeys, bindTempoKeys } from "librawl/audio";
import Dropzone from "react-dropzone";
import Modal from "react-modal";
import {
  Redirect,
  Route,
  RouteComponentProps,
  Switch,
  useLocation,
  withRouter,
} from "react-router-dom";
import styled from "styled-components";
import { slugify } from "transliteration";
import { decomposeScores } from "./rawl/decomposition/decomposeScores";

import { ERROR_FLASH_DURATION_MS, MAX_VOICES } from "../config";
import firebaseConfig from "../config/firebaseConfig";
import defaultAnalyses from "../corpus/analyses.json";
import { handleSongClick as handleSongClickUtil } from "../handlers/handleSongClick";
import { canonicalMidiSlug } from "../handlers/midiSlugAliases";
import MIDIPlayer from "../players/ThreadedMIDIPlayer";
import OriginalAudio, { OriginalAudioState } from "../audio/OriginalAudio";
import { OriginalAudioAsset } from "../types/firestore";
import { unlockAudioContext } from "../util";
import Alert from "./Alert";
import { AppContext } from "./AppContext";
import { PlaybackTimeProvider } from "./PlaybackTimeContext";
import AppFooter, { FOOTER_HEIGHT } from "./AppFooter";
import AppHeader, { HEADER_HEIGHT } from "./AppHeader";
import { SearchProvider } from "./SearchContext";
import { SearchContent } from "./GlobalSearch";
import DropMessage from "./DropMessage";
import Pieces from "./Pieces";
import Lakh from "./lakh/Lakh";
import { lakhAnalysisKey } from "./lakh/catalog";
import Histograms from "./rawl/Histograms";
import OldLandingPage from "./rawl/OldLandingPage";
import MaqamReference from "./rawl/MaqamReference";
import HoroAnalysis from "./rawl/horo/HoroAnalysis";
import Rawl, { RawlProps } from "./rawl/Rawl";
import { ShortcutHelp } from "./rawl/ShortcutHelp";
import {
  ANALYSIS_STUB,
  Analyses,
  Analysis,
  MeasuresSpan,
  Snippet,
  getExcludedVoices,
  getDrumVoices,
} from "./rawl/analysis";
import Blog from "./rawl/blog/Blog";
import Book from "./rawl/book/Book";
import BookOnStyles from "./rawl/book/BookOnStyles";
import Corpus from "./rawl/corpora/Corpus";
import { usesQanunTimbre } from "./rawl/corpora/corpora";
import OrphansPage from "./rawl/corpora/OrphansPage";
import MusescoreUploadTracker from "./rawl/corpora/MusescoreUploadTracker";
import Structures, { StructuresProps } from "./rawl/corpora/Structures";
import ChromaticMinorBassSearch from "./rawl/corpora/ChromaticMinorBassSearch";
import HarmonicSearch from "./rawl/corpora/HarmonicSearch";
import Decomposition from "./rawl/decomposition/Decomposition";
import Converter from "./rawl/editor/Converter";
import Editor from "./rawl/editor/Editor";
import EditorLandingPage, {
  StyledButton,
} from "./rawl/editor/EditorLandingPage";
import { DropSaveForm, saveMidiFromLink } from "./rawl/midiStorage";

import { ParsingResult } from "./rawl/parseMidi";
import transformMidi from "./rawl/transformMidi";
import {
  ADMIN_USER_ID,
  AnnotationVersions,
  resolveAnnotations,
} from "./annotationVersions";

// Constants
export const DUMMY_CALLBACK = () => {};
export { ADMIN_USER_ID } from "./annotationVersions";

export type VoiceMask = boolean[];

type AppState = {
  loading: boolean;
  loadingUser: boolean;
  paused: boolean;
  ejected: boolean;
  playerError: null;
  currentSongNumVoices: number;
  currentSongDurationMs: number;
  currentSongPositionMs: number;
  tempo: number;
  transpose: number;
  persistTranspose: boolean;
  firstTonic: number | null;
  voiceMask: VoiceMask;
  voiceNames: string[];
  showPlayerError: boolean;
  user: User;
  songUrl: string;
  volume: number;
  directories: any;
  parsing: ParsingResult;
  enableManualRemeasuring: boolean;
  analyses: Analyses;
  annotationVersions: AnnotationVersions;
  selectedAnnotationOwners: Record<string, string>;
  latencyCorrectionMs: number;
  fileToDownload: Uint8Array;
  showShortcutHelp: boolean;
  rawlProps: RawlProps | null;
  currentMidi: {
    id: string;
    title: string;
    slug: string;
    sourceUrl: string | null;
    analysisKey?: string;
    originalAudio?: OriginalAudioAsset;
  } | null;
  originalAudioActive: boolean;
  originalAudioLoading: boolean;
  originalAudioError: boolean;
  audioContextLocked: boolean;
  audioContextState: string;
  currentMidiBuffer: ArrayBuffer | null;
  hoveredMeasuresSpan: MeasuresSpan | null;
};

type KeyboardHandler = (e: KeyboardEvent) => void;

Modal.setAppElement("#root");

const AppMainContent = styled.div`
  height: calc(100vh - ${HEADER_HEIGHT} - ${FOOTER_HEIGHT + 1}px);
  height: calc(100dvh - ${HEADER_HEIGHT} - ${FOOTER_HEIGHT + 1}px);
  overflow-y: auto;
  padding: 0;
`;

class App extends React.Component<RouteComponentProps, AppState> {
  private timeSliderStore = createTimeSliderStore();
  private contentAreaRef: React.RefObject<HTMLDivElement>;
  private errorTimer: number;
  private midiPlayer: MIDIPlayer;
  private pendingMidiPlayer: MIDIPlayer | null = null;
  private audioPlayerReady: Promise<void>;
  private currUrl: string;
  private db: Firestore;
  private mediaSessionAudio: HTMLAudioElement;
  private gainNode: GainNode;
  private originalAudio: OriginalAudio;
  private originalAudioUrl: string | null = null;
  private pendingOriginalAutoplay = false;
  private path: string;
  private hash: string;
  private midi: ArrayBuffer;
  private droppedFilename: string;
  private keyboardHandlers: Map<string, KeyboardHandler> = new Map();
  private playbackKeys?: ReturnType<typeof bindPlaybackKeys>;
  private tempoKeysCleanup: (() => void) | null = null;
  private audioContext: AudioContext;
  private annotationVersions: AnnotationVersions = Object.fromEntries(
    Object.entries(defaultAnalyses).map(([key, analysis]) => [
      key,
      {
        [ADMIN_USER_ID]: { ownerId: ADMIN_USER_ID, author: "Admin", analysis },
      },
    ]),
  ) as unknown as AnnotationVersions;
  private annotationSelections: Record<string, string> = {};
  // Keep saved/user-edited annotations separate from repository defaults.
  // Clean mode selects only the logged-in user's version from this map.
  private cleanAnnotationVersions: AnnotationVersions = {};
  private cleanGuestAnalyses: Analyses = {};
  private annotationWrites: Promise<void> = Promise.resolve();
  private editedAnnotations = new Set<string>();
  private annotationRevisions = new Map<string, number>();
  private unsavedAnnotations = new Set<string>();
  private pendingAnnotationSaves = new Map<
    string,
    { analysis: Analysis; revision: number; promise: Promise<void> }
  >();

  private warnAboutUnsavedAnnotations = (event: BeforeUnloadEvent) => {
    if (!this.unsavedAnnotations.size) return;
    event.preventDefault();
    event.returnValue = "";
  };

  constructor(props) {
    super(props);
    autoBindReact(this);
    window.addEventListener("beforeunload", this.warnAboutUnsavedAnnotations);

    this.attachMediaKeyHandlers();
    this.contentAreaRef = React.createRef();
    this.errorTimer = null;
    this.midiPlayer = null; // Need a reference to MIDIPlayer to handle SoundFont loading.
    this.currUrl = null;

    // Initialize Firebase
    const firebaseApp = firebaseInitializeApp(firebaseConfig);
    const auth = getAuth(firebaseApp);
    this.db = getFirestore(firebaseApp);

    this.loadPublicAnnotations();

    onAuthStateChanged(auth, (user) => {
      this.annotationSelections = {};
      this.setState({ user, loadingUser: !!user }, () => {
        this.refreshAnnotations();
        if (user) this.loadUserAnalyses(user.uid);
      });
    });

    // Initialize audio context
    // @ts-ignore webkitAudioContext needed for Safari <=13
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)({
      latencyHint: "interactive",
    });

    this.audioContext.suspend();

    // Get latency correction from localStorage
    const savedLatencyCorrection = localStorage.getItem("latencyCorrectionMs");
    const initialLatencyCorrection = savedLatencyCorrection
      ? parseInt(savedLatencyCorrection, 10)
      : 500;

    // Initialize state with actual audio context state
    this.state = {
      loading: true,
      loadingUser: true,
      paused: true,
      ejected: true,
      playerError: null,
      currentSongNumVoices: 0,
      currentSongDurationMs: 1,
      currentSongPositionMs: 0,
      tempo: 1,
      ...readTransposeSettings(),
      firstTonic: null,
      voiceMask: Array(MAX_VOICES).fill(true),
      voiceNames: Array(MAX_VOICES).fill(""),
      showPlayerError: false,
      user: null,
      songUrl: null,
      volume: 150,
      directories: {},
      parsing: null,
      enableManualRemeasuring: false,
      analyses: this.isCleanMode()
        ? this.cleanAnalysisStubs()
        : (defaultAnalyses as unknown as Analyses),
      annotationVersions: this.isCleanMode() ? {} : this.annotationVersions,
      selectedAnnotationOwners: {},
      latencyCorrectionMs: initialLatencyCorrection,
      fileToDownload: null,
      showShortcutHelp: false,
      rawlProps: null,
      currentMidi: null,
      originalAudioActive: false,
      originalAudioLoading: false,
      originalAudioError: false,
      audioContextLocked: this.audioContext.state === "suspended",
      audioContextState: this.audioContext.state,
      currentMidiBuffer: null,
      hoveredMeasuresSpan: null,
    };

    const gainNode = (this.gainNode = this.audioContext.createGain());
    gainNode.gain.value = 1;
    gainNode.connect(this.audioContext.destination);
    const recording = document.createElement("audio");
    recording.hidden = true;
    recording.dataset.rawlOriginalAudio = "";
    document.body.appendChild(recording);
    this.originalAudio = new OriginalAudio(
      recording, this.audioContext, gainNode,
      this.handleOriginalAudioState,
      (positionMs, wasPlaying) => this.resumeMidiFromRecording(positionMs, wasPlaying),
    );
    unlockAudioContext(this.audioContext);
  }

  componentDidMount() {
    this.playbackKeys = bindPlaybackKeys({
      toggle: () => this.togglePause(),
      enabled: () =>
        !this.state.ejected &&
        !window.__disableGlobalShortcuts &&
        !this.state.showShortcutHelp &&
        // Keep Space activation native when a measure toolbar button has focus.
        !document.activeElement?.matches("[data-measure-toolbar] button, .rawln-section-command"),
    });
    this.tempoKeysCleanup = bindTempoKeys({
      target: document,
      adjustTempo: (delta) => this.setSpeedRelative(delta),
      enabled: () => !window.__disableGlobalShortcuts && !this.state.showShortcutHelp,
    });
    this.audioPlayerReady = this.initAudioPlayer(this.gainNode);

    // Inline processMidiUrls here
    const location = this.props.location;
    const params = new URLSearchParams(location.search);

    const link = params.get("link");
    if (link) {
      saveMidiFromLink(link);
    }

    const [, urlSlug] = location.pathname.split("/f/");

    if (urlSlug) {
      const slug = canonicalMidiSlug(urlSlug);
      if (slug !== urlSlug) {
        this.props.history.replace({ ...location, pathname: `/f/${slug}` });
      }
      this.handleSongClick(slug);
    }
  }

  currentAnnotationKey() {
    return (
      this.state.currentMidi?.analysisKey ||
      (this.state.currentMidi?.slug
        ? `f/${this.state.currentMidi.slug}`
        : this.path)
    );
  }

  isCleanMode() {
    return new URLSearchParams(this.props.location.search).get("clean") === "1";
  }

  cleanAnalysisStubs(): Analyses {
    const analyses: Analyses = {};
    Object.entries(this.annotationVersions).forEach(([key, owners]) => {
      const measures = owners[ADMIN_USER_ID]?.analysis.measures;
      if (measures) {
        analyses[key] = {
          ...ANALYSIS_STUB,
          measures: {
            measureStarts: { ...measures.measureStarts },
            beatsPerMeasure: { ...measures.beatsPerMeasure },
          },
        };
      }
    });
    return analyses;
  }

  availableAnnotationVersions(): AnnotationVersions {
    if (!this.isCleanMode()) return this.annotationVersions;
    const userId = this.state.user?.uid;
    if (!userId) return {};
    return Object.fromEntries(
      Object.entries(this.cleanAnnotationVersions).map(([key, owners]) => [
        key,
        owners[userId] ? { [userId]: owners[userId] } : {},
      ]),
    );
  }

  refreshAnnotations() {
    const versions = this.availableAnnotationVersions();
    const { analyses: savedAnalyses, selectedOwners } = resolveAnnotations(
      versions,
      this.annotationSelections,
      this.state.user?.uid,
    );
    const analyses = this.isCleanMode()
      ? { ...this.cleanAnalysisStubs(), ...savedAnalyses }
      : savedAnalyses;
    if (this.isCleanMode() && !this.state.user) {
      Object.assign(analyses, this.cleanGuestAnalyses);
    }
    this.setState((previous) => ({
      analyses,
      annotationVersions: { ...versions },
      selectedAnnotationOwners: selectedOwners,
      rawlProps: previous.rawlProps
        ? {
            ...previous.rawlProps,
            savedAnalysis: analyses[this.currentAnnotationKey()] ?? null,
          }
        : null,
    }));
  }

  selectAnnotation(analysisKey: string, ownerId: string) {
    this.annotationSelections[analysisKey] = ownerId;
    this.refreshAnnotations();
  }

  putAnnotation(
    analysisKey: string,
    ownerId: string,
    author: string,
    analysis,
    fromRepository = false,
  ) {
    this.annotationVersions[analysisKey] = {
      ...this.annotationVersions[analysisKey],
      [ownerId]: { ownerId, author, analysis },
    };
    if (!fromRepository) {
      this.cleanAnnotationVersions[analysisKey] = {
        ...this.cleanAnnotationVersions[analysisKey],
        [ownerId]: this.annotationVersions[analysisKey][ownerId],
      };
    }
  }

  async loadPublicAnnotations() {
    await Promise.all([
      getDoc(doc(this.db, "users", ADMIN_USER_ID))
        .then((snapshot) => {
          Object.entries(snapshot.data()?.analyses || {}).forEach(
            ([key, analysis]) => {
              if (!this.editedAnnotations.has(`${ADMIN_USER_ID}:${key}`)) {
                this.putAnnotation(key, ADMIN_USER_ID, "Admin", analysis);
              }
            },
          );
          this.refreshAnnotations();
        })
        .catch((error) =>
          console.error("Could not load admin annotations", error),
        ),
      getDocs(collection(this.db, "annotations"))
        .then((snapshot) => {
          snapshot.forEach((entry) => {
            const { analysisKey, ownerId, author, analysis } = entry.data();
            if (
              analysisKey &&
              ownerId &&
              ownerId !== ADMIN_USER_ID &&
              analysis &&
              !this.editedAnnotations.has(`${ownerId}:${analysisKey}`)
            ) {
              this.putAnnotation(
                analysisKey,
                ownerId,
                author || "Contributor",
                analysis,
              );
            }
          });
          this.refreshAnnotations();
        })
        .catch((error) => {
          console.error("Could not load community annotations", error);
          alert(
            "Could not load community annotations. Please try reloading the page.",
          );
        }),
    ]);
  }

  async loadUserAnalyses(userId: string) {
    try {
      const snapshot = await getDoc(doc(this.db, "users", userId));
      if (this.state.user?.uid !== userId) return;
      // Keep annotations saved by earlier versions of the app available.
      Object.entries(snapshot.data()?.analyses || {}).forEach(
        ([key, analysis]) => {
          if (
            !this.editedAnnotations.has(`${userId}:${key}`) &&
            (userId === ADMIN_USER_ID ||
              !this.annotationVersions[key]?.[userId])
          ) {
            this.putAnnotation(
              key,
              userId,
              userId === ADMIN_USER_ID
                ? "Admin"
                : this.state.user.displayName || "Contributor",
              analysis,
            );
          }
        },
      );
      this.refreshAnnotations();
    } catch (error) {
      console.error("Could not load your annotations", error);
      alert(
        "Could not load your saved annotations. Please reload before editing.",
      );
    } finally {
      if (this.state.user?.uid === userId)
        this.setState({ loadingUser: false });
    }
  }

  async initAudioPlayer(destination: AudioNode) {
    const audioState = this.audioContext.state;
    this.setState({
      audioContextLocked: audioState === "suspended",
      audioContextState: audioState,
    });

    // Add event listener to track audio context state changes
    this.audioContext.addEventListener("statechange", () => {
      const newState = this.audioContext.state;
      if (newState === "running" && this.pendingOriginalAutoplay && this.originalAudio.isActive()) {
        this.pendingOriginalAutoplay = false;
        this.originalAudio.setPaused(false);
      }
      this.setState({
        audioContextLocked: newState === "suspended",
        audioContextState: newState,
      });
    });

    try {
      const debug = new URLSearchParams(window.location.search).get("debug");
      const player = new MIDIPlayer(this.audioContext, debug === "timing");
      this.pendingMidiPlayer = player;
      player.on("playerStateUpdate", this.handlePlayerStateUpdate);
      player.on("playerError", this.handlePlayerError);
      await player.initialize(destination);
      if (this.pendingMidiPlayer !== player) return;
      this.pendingMidiPlayer = null;
      this.midiPlayer = player;
      player.setForcedPanning(localStorage.getItem("forcedPanning") === "true");
      this.setState({ loading: false });
    } catch (error) {
      if (!this.pendingMidiPlayer) return;
      this.pendingMidiPlayer = null;
      this.setState({ loading: false, playerError: error.message });
      this.handlePlayerError(error.message);
    }
  }

  static mapSequencerStateToAppState(sequencerState) {
    const map = {
      ejected: "isEjected",
      paused: "isPaused",
      currentSongNumVoices: "numVoices",
      currentSongPositionMs: "positionMs",
      currentSongDurationMs: "durationMs",
      tempo: "tempo",
      voiceNames: "voiceNames",
      songUrl: "url",
    };
    // The UI owns the manual voice selection, initialized when a song loads.
    // Player updates report the effective audio mask, which includes hover solo
    // and must never overwrite the selection restored when hovering ends.
    const appState = {};
    for (let prop in map) {
      const seqProp = map[prop];
      if (seqProp in sequencerState) {
        appState[prop] = sequencerState[seqProp];
      }
    }
    return appState;
  }

  handleLogin() {
    const auth = getAuth();
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("Firebase auth result:", result);
        // Execute callback if provided, or refresh the page
        window.location.reload();
      })
      .catch((error) => {
        console.log("Firebase auth error:", error);
      });
  }

  handleLogout() {
    const auth = getAuth();
    signOut(auth).then(() => {
      this.setState({
        user: null,
      });
    });
  }

  async saveAnalysis(analysis) {
    if (this.path === "drop") return;
    const analysisKey = this.currentAnnotationKey();
    if (!analysisKey) return;
    if (this.state.user) {
      try {
        await this.saveFirebaseAnnotation(analysisKey, analysis);
      } catch (error) {
        console.error("Could not save annotation", error);
        alert(
          "Could not save your annotation. Your edits are still available in this tab. Please retry saving before closing it.",
        );
      }
    } else {
      if (this.isCleanMode()) this.cleanGuestAnalyses[analysisKey] = analysis;
      this.setState((previous) => ({
        analyses: { ...previous.analyses, [analysisKey]: analysis },
      }));
    }
  }

  async saveSnippetForKey(analysisKey: string, snippet: Snippet, exclusiveTags: string[] = []): Promise<boolean> {
    if (!analysisKey) throw new Error("Missing analysis key");
    const analysis = this.state.analyses[analysisKey] || ANALYSIS_STUB;
    const sameSpan = (saved: Snippet) =>
      saved.measuresSpan[0] === snippet.measuresSpan[0] &&
      saved.measuresSpan[1] === snippet.measuresSpan[1];
    const existing = analysis.snippets || [];
    const alreadySaved = existing.some((saved) => sameSpan(saved) && saved.tag === snippet.tag);
    const conflicting = existing.some((saved) => sameSpan(saved) &&
      exclusiveTags.includes(saved.tag) && saved.tag !== snippet.tag);
    if (alreadySaved && !conflicting) {
      if (this.state.user) await this.saveFirebaseAnnotation(analysisKey, analysis);
      return false;
    }

    const updatedAnalysis = {
      ...analysis,
      snippets: [
        ...existing.filter((saved) => !sameSpan(saved) ||
          (saved.tag !== snippet.tag && !exclusiveTags.includes(saved.tag))),
        snippet,
      ],
    };
    if (this.state.user) {
      await this.saveFirebaseAnnotation(analysisKey, updatedAnalysis);
    } else {
      if (this.isCleanMode()) this.cleanGuestAnalyses[analysisKey] = updatedAnalysis;
      await new Promise<void>((resolve) => this.setState((previous) => ({
        analyses: { ...previous.analyses, [analysisKey]: updatedAnalysis },
        rawlProps: this.currentAnnotationKey() === analysisKey && previous.rawlProps
          ? { ...previous.rawlProps, savedAnalysis: updatedAnalysis }
          : previous.rawlProps,
      }), resolve));
    }
    return true;
  }

  async getFirebaseAnnotation(analysisKey: string) {
    const user = this.state.user;
    if (!user || !analysisKey) return null;
    return (
      this.availableAnnotationVersions()[analysisKey]?.[user.uid]?.analysis ??
      null
    );
  }

  annotationRef(analysisKey: string, ownerId: string) {
    return doc(this.db, "annotations", `${ownerId}_${md5(analysisKey)}`);
  }

  async saveFirebaseAnnotation(analysisKey: string, analysis) {
    const user = this.state.user;
    if (!user || !analysisKey) throw new Error("Sign in to save an annotation");
    if (!analysis || typeof analysis !== "object" || Array.isArray(analysis)) {
      throw new Error("An annotation must be a JSON object");
    }
    const key = `${user.uid}:${analysisKey}`;
    const revision = (this.annotationRevisions.get(key) || 0) + 1;
    this.annotationRevisions.set(key, revision);
    this.unsavedAnnotations.add(key);
    // Local edits are authoritative immediately, including while initial reads
    // are still in flight. A save acknowledgement must never replay old state.
    this.editedAnnotations.add(key);
    this.putAnnotation(
      analysisKey,
      user.uid,
      user.uid === ADMIN_USER_ID ? "Admin" : user.displayName || "Contributor",
      analysis,
    );
    this.annotationSelections[analysisKey] = user.uid;
    this.refreshAnnotations();

    const pending = this.pendingAnnotationSaves.get(key);
    if (pending) {
      pending.analysis = analysis;
      pending.revision = revision;
      return pending.promise;
    }

    const save = { analysis, revision, promise: Promise.resolve() };
    this.pendingAnnotationSaves.set(key, save);
    // Keep at most one waiting snapshot per annotation. Once a write starts,
    // subsequent edits get a new queue entry and cannot mutate that write.
    const write = this.annotationWrites
      .catch(() => {})
      .then(async () => {
        if (this.pendingAnnotationSaves.get(key) === save)
          this.pendingAnnotationSaves.delete(key);
        const { analysis, revision } = save;
        if (user.uid === ADMIN_USER_ID) {
          await setDoc(
            doc(this.db, "users", user.uid),
            {
              analyses: { [analysisKey]: analysis },
            },
            { mergeFields: [new FieldPath("analyses", analysisKey)] },
          );
        } else {
          await setDoc(this.annotationRef(analysisKey, user.uid), {
            analysisKey,
            ownerId: user.uid,
            author: user.displayName || "Contributor",
            analysis,
          });
        }
        if (this.annotationRevisions.get(key) === revision)
          this.unsavedAnnotations.delete(key);
      });
    save.promise = write;
    this.annotationWrites = write;
    await write;
  }

  async deleteFirebaseAnnotation(analysisKey: string) {
    const user = this.state.user;
    if (!user || !analysisKey)
      throw new Error("Sign in to delete your annotation");
    const key = `${user.uid}:${analysisKey}`;
    const revision = (this.annotationRevisions.get(key) || 0) + 1;
    this.annotationRevisions.set(key, revision);
    this.unsavedAnnotations.add(key);
    this.editedAnnotations.add(key);
    // A delete is an ordering barrier: later saves must go after it.
    this.pendingAnnotationSaves.delete(key);
    const write = this.annotationWrites
      .catch(() => {})
      .then(async () => {
        // Also remove legacy personal data so it cannot reappear after a reload.
        const userRef = doc(this.db, "users", user.uid);
        const snapshot = await getDoc(userRef);
        if (snapshot.data()?.analyses?.[analysisKey]) {
          await updateDoc(
            userRef,
            new FieldPath("analyses", analysisKey),
            deleteField(),
          );
        }
        if (user.uid !== ADMIN_USER_ID)
          await deleteDoc(this.annotationRef(analysisKey, user.uid));
        if (this.annotationRevisions.get(key) !== revision) return;
        this.unsavedAnnotations.delete(key);
        this.editedAnnotations.add(`${user.uid}:${analysisKey}`);
        const owners = { ...this.annotationVersions[analysisKey] };
        delete owners[user.uid];
        this.annotationVersions[analysisKey] = owners;
        if (this.cleanAnnotationVersions[analysisKey]) {
          delete this.cleanAnnotationVersions[analysisKey][user.uid];
        }
        if (user.uid === ADMIN_USER_ID && defaultAnalyses[analysisKey]) {
          this.putAnnotation(
            analysisKey,
            ADMIN_USER_ID,
            "Admin",
            defaultAnalyses[analysisKey],
            true,
          );
        }
        if (this.state.user?.uid === user.uid)
          delete this.annotationSelections[analysisKey];
        this.refreshAnnotations();
      });
    this.annotationWrites = write;
    await write;
  }

  attachMediaKeyHandlers() {
    if ("mediaSession" in navigator) {
      console.log("Attaching Media Key event handlers.");

      // Limitations of MediaSession: there must always be an active audio element.
      // See https://bugs.chromium.org/p/chromium/issues/detail?id=944538
      //     https://github.com/GoogleChrome/samples/issues/637
      this.mediaSessionAudio = document.createElement("audio");
      this.mediaSessionAudio.src =
        process.env.PUBLIC_URL + "/5-seconds-of-silence.mp3";
      this.mediaSessionAudio.loop = true;
      // The file is already silent. Keep the element unmuted so browsers can
      // treat it as an active media session for headset controls.
      this.mediaSessionAudio.preload = "auto";

      const handlers: Partial<Record<MediaSessionAction, () => void>> = {
        play: () => this.setPlaybackPaused(false),
        pause: () => this.setPlaybackPaused(true),
        seekbackward: () => this.seekRelative(-5000),
        seekforward: () => this.seekRelative(5000),
      };
      for (const action of Object.keys(handlers) as MediaSessionAction[]) {
        try {
          navigator.mediaSession.setActionHandler(action, handlers[action]);
        } catch (error) {
          // Unsupported optional actions must not prevent other controls.
          console.warn(`Media action ${action} is unavailable`, error);
        }
      }
    }

    document.addEventListener("keydown", (e) => {
      // Skip all keyboard shortcuts if globally disabled
      if (window.__disableGlobalShortcuts) return;

      // Keyboard shortcuts: tricky to get it just right and keep the browser behavior intact.
      // The order of switch-cases matters. More privileged keys appear at the top.
      // More restricted keys appear at the bottom, after various input focus states are filtered out.
      if (e.ctrlKey || e.metaKey) return; // avoid browser keyboard shortcuts

      switch (e.key) {
        case "Escape":
          if (e.target instanceof HTMLElement) {
            e.target.blur();
          }
          break;
        default:
      }

      if (
        e.target instanceof HTMLInputElement &&
        e.target.tagName === "INPUT" &&
        (e.target.type === "text" || e.target.type === "search")
      )
        return; // text or search input has focus

      switch (e.key) {
        case "u":
          const { location } = this.props;
          navigator.clipboard.writeText(
            `"${location.pathname.substring(
              location.pathname.lastIndexOf("/") + 1,
            )}", `,
          );
          e.preventDefault();
          break;
        case "h":
          this.toggleShortcutHelp();
          e.preventDefault();
          break;
        case "r":
          this.handleToggleManualRemeasuring();
          e.preventDefault();
          break;
        default:
      }

      if (
        e.target instanceof HTMLInputElement &&
        e.target.tagName === "INPUT" &&
        e.target.type === "range"
      )
        return; // a range slider has focus

      switch (e.key) {
        case "ArrowLeft":
          this.seekRelative(-5000);
          e.preventDefault();
          break;
        case "ArrowRight":
          this.seekRelative(5000);
          e.preventDefault();
          break;
        default:
      }

      // Run all registered handlers
      this.keyboardHandlers.forEach((handler) => handler(e));
    });
  }

  handleSequencerStateUpdate(sequencerState) {
    const { isEjected } = sequencerState;

    if (isEjected) {
      this.setState({
        ejected: true,
        currentSongNumVoices: 0,
        currentSongPositionMs: 0,
        currentSongDurationMs: 1,
        songUrl: null,
      });

      this.syncMediaSession("none");
    } else {
      this.syncMediaSession(
        this.isPlaying() ? "playing" : "paused",
      );

      this.setState({
        ...App.mapSequencerStateToAppState(sequencerState),
      });
    }
  }

  handlePlayerError(message) {
    this.originalAudio.reset();
    this.handleSequencerStateUpdate({ isEjected: true });
    if (message) this.setState({ playerError: message });
    this.setState({ showPlayerError: !!message });
    clearTimeout(this.errorTimer);
    // see https://chatgpt.com/share/14effd20-b14e-4fb1-b644-6b76a6151c1d
    // @ts-ignore
    this.errorTimer = setTimeout(
      () => this.setState({ showPlayerError: false }),
      ERROR_FLASH_DURATION_MS,
    );
  }

  isPlaying = () => this.originalAudio?.isActive()
    ? this.originalAudio.isPlaying()
    : !!this.midiPlayer?.isPlaying();

  getCurrentPositionMs = () => this.originalAudio?.isActive()
    ? this.originalAudio.getPositionMs()
    : this.midiPlayer?.getPositionMs() || 0;

  handleOriginalAudioState = (state: OriginalAudioState) => {
    if (!state.active) this.pendingOriginalAutoplay = false;
    this.setState(previous => ({
      originalAudioActive: state.active,
      originalAudioLoading: state.loading,
      originalAudioError: state.error,
      paused: state.active ? !state.playing : previous.paused,
      currentSongPositionMs: state.active ? this.getCurrentPositionMs() : previous.currentSongPositionMs,
    }));
    if (state.active) this.syncMediaSession(state.playing ? "playing" : "paused");
  };

  resumeMidiFromRecording = (positionMs: number, playing: boolean) => {
    if (!this.midiPlayer || this.state.ejected) return;
    this.midiPlayer.seekMs(Math.min(positionMs, this.midiPlayer.getDurationMs()));
    if (playing !== this.midiPlayer.isPlaying()) this.midiPlayer.togglePause();
    this.setState({ paused: !playing, currentSongPositionMs: positionMs });
    this.syncMediaSession(playing ? "playing" : "paused");
  };

  toggleAudioSource = () => {
    if (!this.midiPlayer || this.state.ejected) return;
    this.pendingOriginalAutoplay = false;
    const positionMs = this.getCurrentPositionMs();
    const playing = this.isPlaying();
    if (this.originalAudio.isActive()) {
      this.originalAudio.deactivate();
      this.resumeMidiFromRecording(positionMs, playing);
    } else if (this.originalAudioUrl) {
      this.midiPlayer.pause();
      this.originalAudio.activate(this.originalAudioUrl, positionMs, playing, this.state.tempo);
      if (playing) void this.handleUnlockAudioContext();
    }
  };

  togglePause() {
    if (!this.midiPlayer) return;
    this.setPlaybackPaused(this.isPlaying());
  }

  play = () => this.setPlaybackPaused(false);

  setPlaybackPaused(paused: boolean) {
    if (this.state.ejected || !this.midiPlayer) return;
    this.pendingOriginalAutoplay = false;

    // Use the player's synchronous state so repeated headset commands are
    // idempotent, even before React has rendered the previous update.
    if (this.originalAudio.isActive()) {
      this.originalAudio.setPaused(paused);
    } else if (this.midiPlayer.isPlaying() === paused) {
      this.midiPlayer.togglePause();
    }
    if (!paused && this.audioContext.state === "suspended") {
      void this.handleUnlockAudioContext().catch((error) => {
        console.warn("Could not resume audio context", error);
      });
    }
    this.syncMediaSession(paused ? "paused" : "playing");
    this.setState({ paused });
  }

  syncMediaSession(playbackState: MediaSessionPlaybackState) {
    if (!this.mediaSessionAudio || !("mediaSession" in navigator)) return;

    navigator.mediaSession.playbackState = playbackState;
    if (playbackState === "playing") {
      if (this.mediaSessionAudio.paused) {
        void this.mediaSessionAudio.play().catch((error) => {
          // A later user gesture can retry if autoplay was blocked. Pausing
          // while play() is pending also legitimately rejects with AbortError.
          if (error.name !== "AbortError") {
            console.warn("Could not activate media controls", error);
          }
        });
      }
    } else {
      this.mediaSessionAudio.pause();
    }
  }

  handleTimeSliderChange(event) {
    const pos = event.target ? event.target.value : event;
    const seekMs = Math.floor(pos * this.state.currentSongDurationMs);

    this.seekRelativeInner(seekMs);
  }

  seekRelative(ms: number) {
    const durationMs = this.state.currentSongDurationMs;
    const seekMs = clamp(this.getCurrentPositionMs() + ms, 0, durationMs);

    this.seekRelativeInner(seekMs);
  }

  seekRelativeInner(seekMs: number) {
    seekMs = snapFirstMeasureSeek(
      seekMs,
      this.state.parsing,
      this.state.analyses[this.currentAnnotationKey()]?.measures,
    );
    if (this.originalAudio.isActive()) this.originalAudio.seekMs(seekMs);
    this.midiPlayer?.seekMs(seekMs);
    this.setState({
      currentSongPositionMs: seekMs, // Smooth
    });
    setTimeout(() => {
      if (this.isPlaying()) {
        this.setState({
          currentSongPositionMs: this.getCurrentPositionMs(), // Accurate
        });
      }
    }, 100);
  }

  seekForRawl = (seekMs: number) => this.seekRelativeInner(seekMs);

  hoveredVoiceIndex: number | number[] | null = null;

  handleVoiceHover = (voiceIndex: number | number[] | null) => {
    this.hoveredVoiceIndex = voiceIndex;
    this.midiPlayer?.setVoiceMask(
      voiceIndex === null
        ? this.state.voiceMask
        : this.state.voiceMask.map((_, index) => Array.isArray(voiceIndex) ? voiceIndex.includes(index) : index === voiceIndex),
    );
  };

  handleSetVoiceMask(voiceMask: VoiceMask) {
    const nextVoiceMask = [...voiceMask];
    this.midiPlayer?.setVoiceMask(
      this.hoveredVoiceIndex === null
        ? nextVoiceMask
        : nextVoiceMask.map((_, index) => Array.isArray(this.hoveredVoiceIndex) ? this.hoveredVoiceIndex.includes(index) : index === this.hoveredVoiceIndex),
    );
    // Lakh and embedded players consume rawlProps rather than the route props.
    // Keep their controls in sync so subsequent clicks use the current mask.
    this.setState((prevState) => ({
      voiceMask: nextVoiceMask,
      rawlProps: prevState.rawlProps
        ? { ...prevState.rawlProps, voiceMask: nextVoiceMask }
        : prevState.rawlProps,
    }));
  }

  handleForcedPanningChange = (enabled: boolean) => {
    this.midiPlayer?.setForcedPanning(enabled);
  };

  handleSetDrumVoices = (voices: number[]) => {
    this.midiPlayer?.setDrumVoices(voices);
  };

  handleTransposeChange = (semitones: number) => {
    if (this.originalAudio.isActive()) return;
    if (!Number.isFinite(semitones)) return;
    const transpose = Math.max(-12, Math.min(12, Math.round(semitones)));
    this.midiPlayer?.setTranspose(transpose);
    this.setState({ transpose });
    saveTransposeSettings(this.state.persistTranspose, transpose);
  };

  handlePersistTransposeChange = (persistTranspose: boolean) => {
    this.setState({ persistTranspose });
    saveTransposeSettings(persistTranspose, this.state.transpose);
  };

  setFirstTonic = (firstTonic: number | null) => {
    this.setState((state) =>
      state.firstTonic === firstTonic ? null : { firstTonic },
    );
  };

  handleTempoChange(event) {
    const tempo = parseFloat(event.target ? event.target.value : event) || 1.0;
    this.originalAudio.setTempo(tempo);
    this.midiPlayer?.setTempo(tempo);
    this.setState({
      tempo: tempo,
    });
  }

  setSpeedRelative(delta) {
    const tempo = clamp(this.state.tempo + delta, 0.1, 4);
    this.originalAudio.setTempo(tempo);
    this.midiPlayer?.setTempo(tempo);
    this.setState({
      tempo: tempo,
    });
  }

  handleSongClick = async (slug: string, options?: { startPaused?: boolean }) => {
    try {
      // Structures snippets retain Lakh annotation keys, not Firebase slugs.
      if (slug.startsWith("c/MIDI/")) {
        const [artist, ...trackParts] = slug.slice("c/MIDI/".length).split("/");
        const track = trackParts.join("/");
        if (!artist || !track) throw new Error(`Invalid Lakh key: ${slug}`);
        await this.loadLakhTrack(artist, track, new AbortController().signal, !options?.startPaused);
        return;
      }

      await handleSongClickUtil(
        {
          setState: this.setState.bind(this),
          loadMidi: this.loadMidi,
          state: this.state,
        },
        slug,
        options?.startPaused,
      );

      // After successful load, start playback automatically
      if (!options?.startPaused && this.midiPlayer && this.state.paused && !this.originalAudio.isActive()) {
        this.togglePause();
      }
    } catch (error) {
      console.log(error);
    }
  };

  loadLakhTrack = async (
    artist: string,
    track: string,
    signal: AbortSignal,
    shouldAutoPlay = true,
  ) => {
    const response = await fetch(
      `${process.env.PUBLIC_URL}/lakh-data/${encodeURIComponent(
        artist,
      )}/${encodeURIComponent(track)}`,
      { signal, cache: "no-store" },
    );
    if (!response.ok)
      throw new Error(`Could not load ${track} (${response.status}).`);
    const buffer = await response.arrayBuffer();
    if (signal.aborted) return;
    if (new TextDecoder().decode(buffer.slice(0, 4)) !== "MThd") {
      throw new Error(
        `The static file for ${track} is missing or is not a MIDI file.`,
      );
    }
    const analysisKey = lakhAnalysisKey(artist, track);
    this.path = analysisKey;
    await new Promise<void>((resolve) =>
      this.setState(
        {
          parsing: null,
          rawlProps: null,
          currentMidi: {
            id: analysisKey,
            slug: "",
            title: `${artist} — ${track.replace(/\.mid$/i, "")}`,
            sourceUrl: "https://colinraffel.com/projects/lmd/",
            analysisKey,
          },
        },
        resolve,
      ),
    );
    if (signal.aborted) return;
    await this.playSongBuffer(track, buffer, shouldAutoPlay, signal);
  };

  loadMidi = async (midiBlob: Blob, playbackStartedCallback?: () => void, shouldAutoPlay = true) => {
    await this.audioPlayerReady;
    this.originalAudioUrl = this.state.currentMidi?.originalAudio?.url || null;
    const originalAudioUrl = this.originalAudioUrl;
    const midiShouldAutoPlay = shouldAutoPlay && !originalAudioUrl;
    this.originalAudio.reset();
    if (this.midiPlayer) {
      midiBlob
        .arrayBuffer()
        .then((arrayBuffer) => {
          const transformedBuffer = transformMidi(new Uint8Array(arrayBuffer));

          this.setState({ currentMidiBuffer: arrayBuffer });

          this.midiPlayer.setPlaybackStartedCallback(midiShouldAutoPlay ? playbackStartedCallback : undefined);

          this.midiPlayer
            .loadData(transformedBuffer, this.state.currentMidi?.slug || "", midiShouldAutoPlay, [], [], this.state.transpose,
              usesQanunTimbre(this.state.currentMidi?.slug) ? "qanun" : undefined)
            .then((parsingResult) => {
              this.setState({ parsing: parsingResult }, () => {
                this.setupMidiPlayer(() => {
                  if (originalAudioUrl) {
                    // Keep the synth paused from the start: no MIDI attack may
                    // leak before the default recording has been selected.
                    this.pendingOriginalAutoplay = shouldAutoPlay && this.audioContext.state !== "running";
                    this.originalAudio.activate(
                      originalAudioUrl, 0,
                      shouldAutoPlay && !this.pendingOriginalAutoplay,
                      this.state.tempo,
                    );
                  }
                  if (!midiShouldAutoPlay) playbackStartedCallback?.();
                });
              });
            })
            .catch((error) => {
              console.error("Error loading MIDI:", error);
              this.handlePlayerError(error.message);
            });
        })
        .catch((error) => {
          console.error("Error reading MIDI:", error);
          this.handlePlayerError(error.message);
        });
    }
  };

  handleToggleManualRemeasuring = () => {
    this.setState((prevState) => {
      const enableManualRemeasuring = !prevState.enableManualRemeasuring;
      return {
        enableManualRemeasuring,
        // Lakh and embedded players read the stored props created on track load.
        rawlProps: prevState.rawlProps
          ? { ...prevState.rawlProps, enableManualRemeasuring }
          : prevState.rawlProps,
      };
    });
  };

  setupMidiPlayer = (onReady?: () => void) => {
    this.setState(
      (prevState) => {
        const slug = prevState.currentMidi?.slug;
        const analysisKey = prevState.currentMidi?.analysisKey || `f/${slug}`;
        const savedAnalysis = prevState.analyses[analysisKey];

        if (!this.state.parsing) {
          return null;
        }

        const newRawlProps = {
          parsingResult: this.state.parsing,
          getCurrentPositionMs: this.getCurrentPositionMs,
          savedAnalysis: savedAnalysis,
          saveAnalysis: this.saveAnalysis,
          voiceNames: this.state.voiceNames,
          voiceMask: this.state.voiceMask,
          setVoiceMask: this.handleSetVoiceMask,
          onVoiceHover: this.handleVoiceHover,
          onForcedPanningChange: this.handleForcedPanningChange,
          setDrumVoices: this.handleSetDrumVoices,
          enableManualRemeasuring: this.state.enableManualRemeasuring,
          seek: this.seekForRawl,
          latencyCorrectionMs: 0,
          registerKeyboardHandler: this.registerKeyboardHandler,
          unregisterKeyboardHandler: this.unregisterKeyboardHandler,
          sourceUrl: prevState.currentMidi?.sourceUrl || null,
        };
        return { rawlProps: newRawlProps };
      },
      () => {
        onReady?.();
      },
    );
  };

  startPlayback = () => {
    if (!this.midiPlayer) {
      // Handle error silently
    }
  };

  handleVolumeChange(volume: number) {
    this.setState({ volume });
    this.gainNode.gain.value = Math.max(0, Math.min(2, volume * 0.01));
  }

  processFetchedDirectory(path, items) {
    const directories = {
      ...this.state.directories,
      [path]: items,
    };
    this.setState({ directories });
  }

  onDrop = (droppedFiles) => {
    const reader = new FileReader();
    const file = droppedFiles[0];
    this.droppedFilename = slugify(file.name.replace(/\.mid$/i, ""));
    const ext = path.extname(file.name).toLowerCase();
    if (ext === ".sf2" && !this.midiPlayer) {
      this.handlePlayerError(
        "MIDIPlayer has not been created - unable to load SoundFont.",
      );
      return;
    }
    reader.onload = async () => {
      const result = reader.result as ArrayBuffer;
      if (ext === ".sf2" && this.midiPlayer) {
        try {
          await this.midiPlayer.loadSoundfont(file.name, result);
        } catch (error) {
          this.handlePlayerError(error.message);
        }
        this.forceUpdate();
      } else {
        this.props.history.push("/drop");
        this.currUrl = null;
        this.midi = result;
        this.playSongBuffer(file.name, result);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  setLatencyCorrectionMs = (latencyCorrectionMs: number) => {
    this.setState({ latencyCorrectionMs });
    localStorage.setItem("latencyCorrectionMs", latencyCorrectionMs.toString());
  };

  handlePlayerStateUpdate(playerState) {
    if (this.originalAudio.isActive()) return;
    const { isStopped, isPlaying } = playerState;
    console.debug("Sequencer.handlePlayerStateUpdate(isStopped=%s)", isStopped);

    if (isStopped) {
      this.currUrl = null;
      this.syncMediaSession(this.state.ejected ? "none" : "paused");
      // Set paused to true when playback has stopped/finished
      this.setState({ paused: true });
    } else {
      // Also update paused state when isPlaying flag is explicitly provided
      if (isPlaying !== undefined) {
        this.setState({ paused: !isPlaying });
      }

      this.handleSequencerStateUpdate({
        url: this.currUrl,
        isEjected: false,
        ...playerState,
      });
    }
  }

  toggleShortcutHelp = () => {
    this.setState((prevState) => ({
      showShortcutHelp: !prevState.showShortcutHelp,
    }));
  };

  async playSongBuffer(
    filepath: string,
    buffer: ArrayBuffer | Uint8Array,
    shouldAutoPlay: boolean = true,
    signal?: AbortSignal,
  ) {
    this.originalAudioUrl = null;
    this.originalAudio.reset();
    this.midiPlayer.suspend();
    this.timeSliderStore.publish(EMPTY_TIME_SLIDER_DATA);
    const transpose = this.state.persistTranspose ? this.state.transpose : 0;
    this.setState({
      transpose,
      firstTonic: null,
    });

    const inputArray =
      buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);

    const uint8Array = transformMidi(inputArray);

    this.hash = md5(uint8Array);

    this.midiPlayer.setTempo(1);

    this.setState({
      // @ts-ignore
      currentMidiBuffer: buffer instanceof ArrayBuffer ? buffer : buffer.buffer,
      paused: !shouldAutoPlay,
    });

    // Apply saved Lakh exclusions before playback can emit any notes.
    const lakhAnalysisKey = this.state.currentMidi?.analysisKey;
    const isLakh = lakhAnalysisKey?.startsWith("c/MIDI/");
    try {
      const parsingResult = await this.midiPlayer.loadData(
        uint8Array,
        filepath,
        shouldAutoPlay,
        getExcludedVoices(
          isLakh ? this.state.analyses[lakhAnalysisKey] : undefined,
          MAX_VOICES,
        ),
        getDrumVoices(
          isLakh ? this.state.analyses[lakhAnalysisKey] : undefined,
          MAX_VOICES,
        ),
        transpose,
      );

      if (signal?.aborted) return;
      const numVoices = this.midiPlayer.getNumVoices();
      const excludedVoices = new Set(
        getExcludedVoices(
          isLakh ? this.state.analyses[lakhAnalysisKey] : undefined,
          numVoices,
        ),
      );
      const voiceMask = Array.from(
        { length: numVoices },
        (_, index) => !excludedVoices.has(index),
      );
      this.hoveredVoiceIndex = null;
      this.midiPlayer.setVoiceMask(voiceMask);
      // Render the new score and its manual selection together so hover effects
      // cannot send the previous song's mask (or the initial 64-voice mask).
      this.setState({ parsing: parsingResult, voiceMask }, () => {
        this.setupMidiPlayer();

        if (!shouldAutoPlay) {
          this.midiPlayer.pause();
        }
      });
    } catch (e) {
      this.handlePlayerError(`Unable to play ${filepath} (${e.message}).`);
      if (signal) throw e;
    }
  }

  registerKeyboardHandler = (id: string, handler: KeyboardHandler) => {
    this.keyboardHandlers.set(id, handler);
  };

  unregisterKeyboardHandler = (id: string) => {
    this.keyboardHandlers.delete(id);
  };

  resetMidiPlayerState = () => {
    this.originalAudioUrl = null;
    this.originalAudio.reset();
    if (this.midiPlayer) {
      this.midiPlayer.eject();
    }
    this.syncMediaSession("none");
    this.setState({
      ejected: true,
      currentSongNumVoices: 0,
      currentSongPositionMs: 0,
      currentSongDurationMs: 1,
      songUrl: null,
      rawlProps: null,
      currentMidi: null,
      parsing: null,
    });
  };

  handleUnlockAudioContext = async () => {
    if (this.audioContext) {
      await this.audioContext.resume();
      this.setState({
        audioContextLocked: this.audioContext.state === "suspended",
        audioContextState: this.audioContext.state,
      });
    }
  };

  getPlaybackTime = () =>
    this.isPlaying()
      ? this.getCurrentPositionMs() / 1000
      : null;

  componentWillUnmount() {
    this.playbackKeys?.destroy();
    this.tempoKeysCleanup?.();
    this.tempoKeysCleanup = null;
    window.removeEventListener(
      "beforeunload",
      this.warnAboutUnsavedAnnotations,
    );
    this.syncMediaSession("none");
    if ("mediaSession" in navigator) {
      const actions: MediaSessionAction[] = [
        "play",
        "pause",
        "seekbackward",
        "seekforward",
      ];
      for (const action of actions) {
        try {
          navigator.mediaSession.setActionHandler(action, null);
        } catch {
          // The browser may not support this action.
        }
      }
    }
    this.originalAudio.dispose();
    this.pendingMidiPlayer?.dispose();
    this.pendingMidiPlayer = null;
    this.midiPlayer?.dispose();
  }

  eject = () => {
    this.originalAudioUrl = null;
    this.originalAudio.reset();
    if (this.midiPlayer) {
      this.midiPlayer.eject();
      this.handleSequencerStateUpdate({ isEjected: true });
      // Reset tempo to 1.0 when ejecting
      this.midiPlayer.setTempo(1.0);
      this.setState({ tempo: 1.0 });
    }
  };

  componentDidUpdate(prevProps: RouteComponentProps) {
    const wasClean =
      new URLSearchParams(prevProps.location.search).get("clean") === "1";
    if (wasClean !== this.isCleanMode()) {
      this.refreshAnnotations();
    }
    const prevPath = prevProps.location.pathname;
    const currentPath = this.props.location.pathname;
    const isStructuresRoute = currentPath.startsWith("/s/");
    const wasStructuresRoute = prevPath.startsWith("/s/");

    // Only eject if navigating into Structures from a non-Structures route
    if (isStructuresRoute && !wasStructuresRoute) {
      this.eject();
      // Reset rawlProps to hide InlineRawl
      this.setState({
        rawlProps: null,
        currentMidi: null,
      });
    }
  }

  render() {
    const rawlProps: RawlProps = {
      parsingResult: this.state.parsing,
      getCurrentPositionMs: this.getCurrentPositionMs,
      savedAnalysis: this.state.analyses[this.path] ?? null,
      saveAnalysis: this.saveAnalysis,
      voiceNames: this.state.voiceNames,
      voiceMask: this.state.voiceMask,
      setVoiceMask: this.handleSetVoiceMask,
      onVoiceHover: this.handleVoiceHover,
      onForcedPanningChange: this.handleForcedPanningChange,
      setDrumVoices: this.handleSetDrumVoices,
      enableManualRemeasuring: this.state.enableManualRemeasuring,
      seek: this.seekForRawl,
      latencyCorrectionMs: 0,
      sourceUrl: this.state.currentMidi?.sourceUrl || null,
    };

    const rawlRoute = (
      <Route
        path={["/f/:slug*", "/c/:chiptuneUrl*", "/drop"]}
        render={({ match }) => {
          const { parsing } = this.state;
          this.path = match.url.slice(1);
          return (
            <>
              {parsing && (
                <>
                  <Rawl
                    parsingResult={parsing}
                    getCurrentPositionMs={this.getCurrentPositionMs}
                    savedAnalysis={this.state.analyses[this.path] ?? null}
                    saveAnalysis={this.saveAnalysis}
                    enableManualRemeasuring={this.state.enableManualRemeasuring}
                    seek={this.seekForRawl}
                    sourceUrl={this.state.currentMidi?.sourceUrl || null}
                    {...rawlProps}
                  />
                  {match.path === "/drop" && (
                    <DropSaveForm
                      midi={this.midi}
                      filename={this.droppedFilename}
                    />
                  )}
                </>
              )}
            </>
          );
        }}
      />
    );

    const decompositionRoute = (
      <Route
        path="/d/:slug/:step?"
        render={({ match }) => {
          const { slug, step } = match.params as {
            slug: string;
            step?: string;
          };
          const currentStep = step ? parseInt(step, 10) : 1;

          // Set the path for analysis storage
          this.path = match.url.slice(1);

          return (
            <Decomposition
              slug={slug}
              step={currentStep}
              setVoiceMask={this.handleSetVoiceMask}
              voiceMask={this.state.voiceMask}
              voiceNames={this.state.voiceNames}
              registerKeyboardHandler={this.registerKeyboardHandler}
              unregisterKeyboardHandler={this.unregisterKeyboardHandler}
              savedAnalysis={this.state.analyses[this.path] ?? null}
              saveAnalysis={this.saveAnalysis}
              getCurrentPositionMs={this.getCurrentPositionMs}
              seek={this.seekForRawl}
              latencyCorrectionMs={0}
            />
          );
        }}
      />
    );

    // Combined render for all routes
    return (
      <PlaybackTimeProvider getTime={this.getPlaybackTime}>
        <AppContext.Provider
          value={{
            handleSongClick: this.handleSongClick,
            rawlProps: this.state.rawlProps,
            setRawlProps: (rawlProps) => this.setState({ rawlProps }),
            analyses: this.state.analyses,
            annotationVersions: this.state.annotationVersions,
            selectedAnnotationOwners: this.state.selectedAnnotationOwners,
            selectAnnotation: this.selectAnnotation,
            saveAnalysis: this.saveAnalysis,
            saveSnippetForKey: this.saveSnippetForKey,
            getFirebaseAnnotation: this.getFirebaseAnnotation,
            saveFirebaseAnnotation: this.saveFirebaseAnnotation,
            deleteFirebaseAnnotation: this.deleteFirebaseAnnotation,
            resetMidiPlayerState: this.resetMidiPlayerState,
            registerKeyboardHandler: this.registerKeyboardHandler,
            unregisterKeyboardHandler: this.unregisterKeyboardHandler,
            currentMidi: this.state.currentMidi,
            setCurrentMidi: (currentMidi) => this.setState({ currentMidi }),
            user: this.state.user,
            loadingUser: this.state.loadingUser,
            seek: this.seekForRawl,
            eject: this.eject,
            currentMidiBuffer: this.state.currentMidiBuffer,
            hoveredMeasuresSpan: this.state.hoveredMeasuresSpan,
            setHoveredMeasuresSpan: (span) =>
              this.setState({ hoveredMeasuresSpan: span }),
            togglePause: this.togglePause,
            play: this.play,
            handleLogin: this.handleLogin,
            handleLogout: this.handleLogout,
            handleToggleManualRemeasuring: this.handleToggleManualRemeasuring,
            enableManualRemeasuring: this.state.enableManualRemeasuring,
            playSongBuffer: this.playSongBuffer,
            latencyCorrectionMs: 0,
            tempo: this.state.tempo,
            transpose: this.state.transpose,
            setFirstTonic: this.setFirstTonic,
            timeSliderStore: this.timeSliderStore,
          }}
        >
          <Dropzone noClick noKeyboard onDrop={this.onDrop}>
            {(dropzoneProps) => (
              <div {...dropzoneProps.getRootProps({ style: { position: "relative" }, "aria-disabled": false })}>
                {this.state.audioContextLocked &&
                  this.state.parsing &&
                  !(this.props.location.pathname === "/e/new") && (
                    <div className="audio-context-overlay">
                      <StyledButton onClick={this.play}>
                        Play
                      </StyledButton>
                    </div>
                  )}
                <DropMessage dropzoneProps={dropzoneProps} />
                <Alert
                  handlePlayerError={this.handlePlayerError}
                  playerError={this.state.playerError}
                  showPlayerError={this.state.showPlayerError}
                />

                <SearchProvider>
                  <AppHeader />
                  <AppMainContent ref={this.contentAreaRef}>
                    <SearchContent>
                      <Switch>
                        <Route path="/old" render={() => <OldLandingPage />} />
                        <Route exact path="/maqam" component={MaqamReference} />
                        <Route exact path="/orphans" component={OrphansPage} />
                        <Route exact path="/musescore-upload-tracker" component={MusescoreUploadTracker} />
                        <Redirect exact from="/corpus/rei_korkus" to="/corpus/ibrahim_al_aryan" />
                        <Route
                          exact
                          path="/corpus/horo/analysis"
                          component={HoroAnalysis}
                        />
                        <Route
                          path="/corpus/:corpus?"
                          render={({ match }) =>
                            match.params.corpus ? (
                              <Corpus slug={match.params.corpus} />
                            ) : (
                              <Pieces />
                            )
                          }
                        />
                        <Route exact path="/e" component={EditorLandingPage} />
                        <Route path="/e/:slug?" component={Editor} />
                        <Route path="/ef/:id/:version?" component={Editor} />
                        <Route path="/book/:slug?" component={BookOnStyles} />
                        <Route path="/blog/:postId?/:slug?" component={Blog} />
                        <Route path="/convert" component={Converter} />
                        <Route exact path="/discover/chromatic-minor-bass" component={ChromaticMinorBassSearch} />
                        <Route exact path="/discover/harmony" component={HarmonicSearch} />
                        {/* Structures routes */}
                        <Route
                          path="/s/"
                          exact
                          render={() => (
                            <Structures analyses={this.state.analyses} />
                          )}
                        />
                        <Route
                          path="/s/:rest*"
                          render={() => (
                            <StructuresWithParams
                              analyses={this.state.analyses}
                            />
                          )}
                        />
                        <Route
                          path={["/lakh", "/c/MIDI"]}
                          render={() => (
                            <Lakh
                              ready={!this.state.loading}
                              loadTrack={this.loadLakhTrack}
                            />
                          )}
                        />
                        {rawlRoute}
                        <Redirect
                          exact
                          from="/d/"
                          to={`/d/${Object.keys(decomposeScores)[0]}/1`}
                        />
                        {decompositionRoute}
                        <Route path="/100/:slug?" component={Book} />
                        <Route path="/beyond/:slug?" component={Book} />
                        <Redirect from="/timeline" to="/corpus/" />
                        <Route path="/histograms" component={Histograms} />
                        <Redirect exact from="/" to="/100" />
                      </Switch>
                    </SearchContent>
                  </AppMainContent>
                </SearchProvider>
                <Route
                  path={["/100", "/beyond", "/s"]}
                  render={() =>
                    this.state.parsing &&
                    !this.state.ejected && (
                      <SnippetTimeSliderData
                        parsingResult={this.state.parsing}
                      />
                    )
                  }
                />
                <AppFooter
                  currentSongDurationMs={this.state.currentSongDurationMs}
                  currentSongPositionMs={this.state.currentSongPositionMs}
                  ejected={this.state.ejected}
                  paused={this.state.paused}
                  volume={this.state.volume}
                  handleTimeSliderChange={this.handleTimeSliderChange}
                  handleVolumeChange={this.handleVolumeChange}
                  togglePause={this.togglePause}
                  getCurrentPositionMs={this.getCurrentPositionMs}
                  tempo={this.state.tempo}
                  setTempo={this.handleTempoChange}
                  transpose={this.state.transpose}
                  setTranspose={this.handleTransposeChange}
                  persistTranspose={this.state.persistTranspose}
                  setPersistTranspose={this.handlePersistTransposeChange}
                  firstTonic={this.state.firstTonic}
                  hasOriginalAudio={!!this.originalAudioUrl}
                  originalAudioActive={this.state.originalAudioActive}
                  originalAudioLoading={this.state.originalAudioLoading}
                  originalAudioError={this.state.originalAudioError}
                  toggleAudioSource={this.toggleAudioSource}
                />

                <Modal
                  isOpen={this.state.showShortcutHelp}
                  onRequestClose={this.toggleShortcutHelp}
                  contentLabel="Keyboard Shortcuts"
                  style={{
                    content: {
                      background: "black",
                      border: "none",
                    },
                    overlay: {
                      backgroundColor: "rgba(0, 0, 0, 0.75)",
                    },
                  }}
                >
                  <ShortcutHelp />
                </Modal>
                <input {...dropzoneProps.getInputProps()} />
              </div>
            )}
          </Dropzone>
        </AppContext.Provider>
      </PlaybackTimeProvider>
    );
  }
}

// Update the StructuresWithParams component to parse the URL manually
const StructuresWithParams: React.FC<StructuresProps> = ({ analyses }) => {
  const location = useLocation();
  const path = location.pathname.slice(3); // Remove '/s/' prefix

  // Find the first slash after the chapter
  const firstSlashIndex = path.indexOf("/");

  // Extract chapter and topic
  const chapter = firstSlashIndex > -1 ? path.slice(0, firstSlashIndex) : path;
  const topic =
    firstSlashIndex > -1 ? path.slice(firstSlashIndex + 1) : undefined;

  return (
    <Structures
      analyses={analyses}
      initialChapter={decodeURIComponent(chapter)}
      initialTopic={topic ? decodeURIComponent(topic) : undefined}
    />
  );
};

export default withRouter(App);
