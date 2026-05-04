import { type CSSProperties, useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  Footprints,
  Headphones,
  Heart,
  Landmark,
  Map,
  MapPin,
  Menu,
  Navigation,
  Pause,
  Play,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Square,
  Star,
  Users,
  Volume2,
} from "lucide-react";
import { TourMap } from "./components/TourMap";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { tourStops, type LanguageCode, type TourStop } from "./data/tourStops";
import { useSpeechSynthesis } from "./hooks/useSpeechSynthesis";

const language: LanguageCode = "en";

export default function App() {
  const [activeStopId, setActiveStopId] = useState(tourStops[0].id);
  const speech = useSpeechSynthesis();

  const activeIndex = useMemo(
    () => tourStops.findIndex((stop) => stop.id === activeStopId),
    [activeStopId],
  );
  const activeStop = tourStops[activeIndex] ?? tourStops[0];
  const nextStop = tourStops[(activeIndex + 1) % tourStops.length];
  const canGoBack = activeIndex > 0;
  const canGoForward = activeIndex < tourStops.length - 1;
  const routeProgress = `${((activeIndex + 1) / tourStops.length) * 100}%`;

  useEffect(() => {
    speech.stop();
  }, [activeStopId, speech.stop]);

  const selectStop = useCallback((stopId: string) => {
    setActiveStopId(stopId);
  }, []);

  const goBack = useCallback(() => {
    setActiveStopId((currentId) => {
      const index = tourStops.findIndex((stop) => stop.id === currentId);
      return tourStops[Math.max(0, index - 1)].id;
    });
  }, []);

  const goForward = useCallback(() => {
    setActiveStopId((currentId) => {
      const index = tourStops.findIndex((stop) => stop.id === currentId);
      return tourStops[Math.min(tourStops.length - 1, index + 1)].id;
    });
  }, []);

  const playNarration = useCallback(() => {
    speech.speak(activeStop.narration[language]);
  }, [activeStop.narration, speech]);

  const shellStyle = {
    "--route-progress": routeProgress,
    "--active-image": `url("${activeStop.image.src}")`,
  } as CSSProperties;

  return (
    <main className="walk-shell" style={shellStyle}>
      <div className="atlas-grid" aria-hidden="true" />
      <div className="route-aura" aria-hidden="true" />
      <div className="floating-compass" aria-hidden="true">
        <Compass size={132} strokeWidth={1.1} />
      </div>

      <section className="walk-experience" aria-labelledby="walk-title">
        <div className="guide-window">
          <TopNavigation
            activeStop={activeStop}
            onStart={speech.isPaused ? speech.resume : playNarration}
          />

          <section className="hero-panel">
            <div key={activeStop.id} className="hero-image" aria-hidden="true" />
            <div className="hero-copy">
              <Badge variant="outline">Self-paced walking guide</Badge>
              <h1 id="walk-title">
                Explore Silay on Foot
                <span>with Local Stories</span>
              </h1>
              <p>
                Follow a cinematic heritage route through plazas, ancestral houses,
                landmarks, and food stops. Tap each stop for narration, map guidance,
                and historical context.
              </p>

              <div className="hero-actions">
                <Button onClick={speech.isPaused ? speech.resume : playNarration}>
                  {speech.isPaused ? (
                    <Play size={18} aria-hidden="true" />
                  ) : (
                    <Volume2 size={18} aria-hidden="true" />
                  )}
                  {speech.isPaused ? "Resume Guide" : "Listen to Stop"}
                </Button>
                <Button variant="outline" onClick={goForward} disabled={!canGoForward}>
                  Next Stop
                  <ArrowRight size={18} aria-hidden="true" />
                </Button>
              </div>

              <div className="social-proof" aria-label="Route confidence">
                <div className="guide-faces" aria-hidden="true">
                  <span>A</span>
                  <span>M</span>
                  <span>J</span>
                </div>
                <div>
                  <strong>Curated for city walks</strong>
                  <span>
                    {[...Array(5)].map((_, index) => (
                      <Star key={index} size={13} fill="currentColor" aria-hidden="true" />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <FeatureStrip />

          <section className="route-gallery" aria-labelledby="route-gallery-title">
            <div className="section-heading">
              <div>
                <span>Walking Route</span>
                <h2 id="route-gallery-title">Historic Stops</h2>
              </div>
              <Button variant="ghost" size="sm" onClick={() => selectStop(tourStops[0].id)}>
                Restart
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>

            <div className="stop-card-grid">
              {tourStops.map((stop) => (
                <TourStopCard
                  key={stop.id}
                  stop={stop}
                  isActive={stop.id === activeStop.id}
                  onSelectStop={selectStop}
                />
              ))}
            </div>
          </section>

          <section className="walk-deeper" aria-label="Tour modes">
            <div>
              <span>Walk deeper. Notice more.</span>
              <h2>Turn the city into an audio trail.</h2>
            </div>
            <div className="mode-pills">
              <span>
                <Headphones size={19} aria-hidden="true" />
                Audio
              </span>
              <span>
                <Route size={19} aria-hidden="true" />
                Route
              </span>
              <span>
                <Camera size={19} aria-hidden="true" />
                Photo Stops
              </span>
            </div>
          </section>

          <StatsRow />
        </div>

        <aside className="stop-sheet" aria-labelledby="active-stop-title">
          <div className="sheet-hero">
            <div key={`${activeStop.id}-sheet`} className="sheet-image" aria-hidden="true" />
            <div className="sheet-toolbar" aria-label="Guide tools">
              <button type="button" aria-label="Search route">
                <Search size={19} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Save stop">
                <Heart size={19} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Open menu">
                <Menu size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="stop-intro">
              <span className="breadcrumb">Home / Route / Stop {activeStop.routeOrder}</span>
              <h2 id="active-stop-title">{activeStop.title}</h2>
              <p>
                <MapPin size={16} aria-hidden="true" />
                {activeStop.category}
              </p>
              <span>{activeStop.summary[language]}</span>

              <div className="stop-facts">
                <Fact
                  icon={<Clock size={18} aria-hidden="true" />}
                  label="Pace"
                  value="8-12 min"
                />
                <Fact
                  icon={<Footprints size={18} aria-hidden="true" />}
                  label="Stop"
                  value={`${activeStop.routeOrder} of ${tourStops.length}`}
                />
                <Fact
                  icon={<Users size={18} aria-hidden="true" />}
                  label="Style"
                  value="Self-guided"
                />
              </div>

              <div className="sheet-actions">
                <Button onClick={speech.isPaused ? speech.resume : playNarration}>
                  {speech.isPaused ? (
                    <Play size={18} aria-hidden="true" />
                  ) : speech.isSpeaking ? (
                    <Volume2 size={18} aria-hidden="true" />
                  ) : (
                    <Headphones size={18} aria-hidden="true" />
                  )}
                  {speech.isPaused ? "Resume" : speech.isSpeaking ? "Restart Audio" : "Play Audio"}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={speech.pause}
                  disabled={!speech.isSpeaking}
                  aria-label="Pause narration"
                >
                  <Pause size={18} aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={speech.stop}
                  disabled={!speech.isSpeaking && !speech.isPaused}
                  aria-label="Stop narration"
                >
                  <Square size={16} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>

          <div className="sheet-body">
            <div className="mini-heading">
              <h3>Route Highlights</h3>
              <span>Tap a scene</span>
            </div>
            <div className="experience-strip">
              {tourStops.slice(0, 4).map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  className={stop.id === activeStop.id ? "is-active" : ""}
                  onClick={() => selectStop(stop.id)}
                >
                  <img src={stop.image.src} alt="" />
                  <strong>{stop.title}</strong>
                  <span>{stop.category}</span>
                </button>
              ))}
            </div>

            <div className="guide-note">
              <div>
                <Navigation size={22} aria-hidden="true" />
              </div>
              <blockquote>{activeStop.narration[language]}</blockquote>
            </div>

            <div className="map-card">
              <div className="mini-heading">
                <h3>Live Walking Map</h3>
                <Button asChild variant="ghost" size="sm">
                  <a href={activeStop.sourceUrl} target="_blank" rel="noreferrer">
                    Source
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <TourMap stops={tourStops} activeStop={activeStop} onSelectStop={selectStop} />
            </div>

            <div className="next-stop-card">
              <div>
                <Sparkles size={20} aria-hidden="true" />
                <span>Up next</span>
                <strong>{nextStop.title}</strong>
              </div>
              <Button variant="secondary" size="sm" onClick={() => selectStop(nextStop.id)}>
                Preview
                <ChevronRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </aside>
      </section>

      <RouteSteps activeStop={activeStop} onBack={goBack} onForward={goForward} />
    </main>
  );
}

type TopNavigationProps = {
  activeStop: TourStop;
  onStart: () => void;
};

function TopNavigation({ activeStop, onStart }: TopNavigationProps) {
  return (
    <header className="window-nav">
      <a className="nav-brand" href="#walk-title" aria-label="Silay WalkGuide">
        <span className="nav-brand-icon">
          <Navigation size={22} aria-hidden="true" />
        </span>
        <span>
          <strong>Silay WalkGuide</strong>
          <small>{activeStop.title}</small>
        </span>
      </a>

      <nav className="nav-links" aria-label="Guide sections">
        <a href="#route-gallery-title">Route</a>
        <a href="#active-stop-title">Story</a>
        <a href="#active-stop-title">Map</a>
        <a href="#active-stop-title">Audio</a>
      </nav>

      <Button size="sm" onClick={onStart}>
        Start Walk
        <Footprints size={16} aria-hidden="true" />
      </Button>
    </header>
  );
}

function FeatureStrip() {
  const features = [
    {
      icon: <Landmark size={24} aria-hidden="true" />,
      title: "Heritage Context",
      detail: "Architecture, civic stories, and memory",
    },
    {
      icon: <Headphones size={24} aria-hidden="true" />,
      title: "Audio Companion",
      detail: "Narration for hands-free exploring",
    },
    {
      icon: <ShieldCheck size={24} aria-hidden="true" />,
      title: "Walkable Flow",
      detail: "Short hops between nearby stops",
    },
    {
      icon: <Map size={24} aria-hidden="true" />,
      title: "Route Map",
      detail: "Tap markers and follow progress",
    },
  ];

  return (
    <div className="feature-strip" aria-label="Guide features">
      {features.map((feature) => (
        <div key={feature.title}>
          <span>{feature.icon}</span>
          <div>
            <strong>{feature.title}</strong>
            <small>{feature.detail}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

type TourStopCardProps = {
  stop: TourStop;
  isActive: boolean;
  onSelectStop: (stopId: string) => void;
};

function TourStopCard({ stop, isActive, onSelectStop }: TourStopCardProps) {
  return (
    <button
      type="button"
      className={`tour-stop-card ${isActive ? "is-active" : ""}`}
      onClick={() => onSelectStop(stop.id)}
      aria-current={isActive ? "step" : undefined}
    >
      <img src={stop.image.src} alt="" />
      <span>Stop {stop.routeOrder}</span>
      <strong>{stop.title}</strong>
      <small>{stop.category}</small>
      <em>
        Open
        <ArrowRight size={14} aria-hidden="true" />
      </em>
    </button>
  );
}

function StatsRow() {
  const stats = [
    ["6", "Story stops"],
    ["2 km", "Easy walking loop"],
    ["90 min", "Suggested pace"],
    ["4.9", "Guide rating"],
  ];

  return (
    <div className="stats-row" aria-label="Tour statistics">
      {stats.map(([value, label]) => (
        <div key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

type FactProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

function Fact({ icon, label, value }: FactProps) {
  return (
    <div className="fact">
      {icon}
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

type RouteStepsProps = {
  activeStop: TourStop;
  onBack: () => void;
  onForward: () => void;
};

function RouteSteps({ activeStop, onBack, onForward }: RouteStepsProps) {
  return (
    <nav className="route-steps" aria-label="Walking guide progress">
      <div className="route-progress" aria-hidden="true">
        <span />
      </div>
      <Button variant="outline" size="icon" onClick={onBack} aria-label="Previous stop">
        <ArrowLeft size={18} aria-hidden="true" />
      </Button>
      <div>
        <span>1. Choose a Stop</span>
        <strong>{activeStop.title}</strong>
      </div>
      <div>
        <span>2. Listen and Walk</span>
        <strong>Follow the story prompts</strong>
      </div>
      <div>
        <span>3. Notice the Details</span>
        <strong>Architecture, food, and memory</strong>
      </div>
      <Button variant="outline" size="icon" onClick={onForward} aria-label="Next stop">
        <ArrowRight size={18} aria-hidden="true" />
      </Button>
    </nav>
  );
}
