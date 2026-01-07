import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trophy, Clock, ArrowRightLeft, Copy, Share2, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logoPng from "@assets/generated_images/minimalist_single-color_sports_vector_logo.png";

export default function TimeConverterPage() {
  const { toast } = useToast();
  const [time, setTime] = useState("");
  const [mmaRound, setMmaRound] = useState(1);
  const [mmaTime, setMmaTime] = useState("");
  const [boxingRound, setBoxingRound] = useState(1);
  const [boxingTime, setBoxingTime] = useState("");

  const calculateDecimal = () => {
    if (!time) return "0.00";
    if (!time.includes(":")) {
      const minutes = Number(time);
      return isNaN(minutes) ? "0.00" : minutes.toFixed(2);
    }
    const [minutesStr, secondsStr] = time.split(":");
    const minutes = Number(minutesStr || 0);
    const seconds = Number(secondsStr || 0);
    if (isNaN(minutes) || isNaN(seconds)) return "0.00";
    const decimalSeconds = seconds / 60;
    return (minutes + decimalSeconds).toFixed(2);
  };

  const calculateMmaDecimal = () => {
    if (!mmaTime) return "0.00";
    const [minutesStr, secondsStr] = mmaTime.includes(":")
      ? mmaTime.split(":")
      : [mmaTime, "0"];
    const minutes = Number(minutesStr || 0);
    const seconds = Number(secondsStr || 0);
    if (isNaN(minutes) || isNaN(seconds)) return "0.00";

    const totalMinutes = (mmaRound - 1) * 5 + minutes;
    const decimalSeconds = seconds / 60;
    return (totalMinutes + decimalSeconds).toFixed(2);
  };

  const generateBreakdownText = () => {
    if (!time) return "Total: 0:00 = 0 + (0/60) = 0.00";
    const [minutesStr, secondsStr] = time.includes(":")
      ? time.split(":")
      : [time, "0"];
    const minutes = Number(minutesStr || 0);
    const seconds = Number(secondsStr || 0);
    if (isNaN(minutes) || isNaN(seconds))
      return "Total: 0:00 = 0 + (0/60) = 0.00";
    const decimalVal = (minutes + seconds / 60).toFixed(2);
    return `Total: ${minutes}:${seconds.toString().padStart(2, "0")} = ${minutes} + (${seconds}/60) = ${decimalVal}`;
  };

  const generateMmaBreakdownText = () => {
    if (!mmaTime)
      return "Fight Ended at 0:00 of Round 1\n\nTotal Fight Time = 0:00 = 0 + (0/60) = 0.00";
    const [minutesStr, secondsStr] = mmaTime.includes(":")
      ? mmaTime.split(":")
      : [mmaTime, "0"];
    const minutes = Number(minutesStr || 0);
    const seconds = Number(secondsStr || 0);
    if (isNaN(minutes) || isNaN(seconds))
      return "Total: 0:00 = 0 + (0/60) = 0.00";

    const totalMinutes = (mmaRound - 1) * 5 + minutes;
    const decimalVal = (totalMinutes + seconds / 60).toFixed(2);
    const totalTimeFormatted = `${totalMinutes}:${seconds.toString().padStart(2, "0")}`;

    return `Fight Ended at ${minutes}:${seconds.toString().padStart(2, "0")} of Round ${mmaRound}\n\nTotal Fight Time = ${totalTimeFormatted} = ${totalMinutes} + (${seconds}/60) = ${decimalVal}`;
  };

  const calculateBoxingDecimal = () => {
    if (!boxingTime) return "0.00";
    const [minutesStr, secondsStr] = boxingTime.includes(":")
      ? boxingTime.split(":")
      : [boxingTime, "0"];
    const minutes = Number(minutesStr || 0);
    const seconds = Number(secondsStr || 0);
    if (isNaN(minutes) || isNaN(seconds)) return "0.00";

    const totalMinutes = (boxingRound - 1) * 3 + minutes;
    const decimalSeconds = seconds / 60;
    return (totalMinutes + decimalSeconds).toFixed(2);
  };

  const generateBoxingBreakdownText = () => {
    if (!boxingTime)
      return "Fight Ended at 0:00 of Round 1\n\nTotal Fight Time = 0:00 = 0 + (0/60) = 0.00";
    const [minutesStr, secondsStr] = boxingTime.includes(":")
      ? boxingTime.split(":")
      : [boxingTime, "0"];
    const minutes = Number(minutesStr || 0);
    const seconds = Number(secondsStr || 0);
    if (isNaN(minutes) || isNaN(seconds))
      return "Total: 0:00 = 0 + (0/60) = 0.00";

    const totalMinutes = (boxingRound - 1) * 3 + minutes;
    const decimalVal = (totalMinutes + seconds / 60).toFixed(2);
    const totalTimeFormatted = `${totalMinutes}:${seconds.toString().padStart(2, "0")}`;

    return `Fight Ended at ${minutes}:${seconds.toString().padStart(2, "0")} of Round ${boxingRound}\n\nTotal Fight Time = ${totalTimeFormatted} = ${totalMinutes} + (${seconds}/60) = ${decimalVal}`;
  };

  const decimalValue = calculateDecimal();
  const mmaDecimalValue = calculateMmaDecimal();
  const boxingDecimalValue = calculateBoxingDecimal();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateBreakdownText());
    toast({
      title: "Copied!",
      description: "Breakdown copied to clipboard.",
    });
  };

  const copyMmaToClipboard = () => {
    navigator.clipboard.writeText(generateMmaBreakdownText());
    toast({
      title: "Copied!",
      description: "MMA breakdown copied to clipboard.",
    });
  };

  const copyBoxingToClipboard = () => {
    navigator.clipboard.writeText(generateBoxingBreakdownText());
    toast({
      title: "Copied!",
      description: "Boxing breakdown copied to clipboard.",
    });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-black p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <img src={logoPng} alt="GT Fantasy Calc Logo" className="w-12 h-12 rounded-xl object-contain border border-white/10 p-1 bg-white/5" />
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display uppercase italic">
                GT FANTASY<span className="text-primary ml-2">CALC</span>
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/">
                <Button variant="ghost">Basketball</Button>
              </Link>
              <Link href="/baseball">
                <Button variant="ghost">Baseball</Button>
              </Link>
              <Link href="/football">
                <Button variant="ghost">Football</Button>
              </Link>
              <Link href="/tennis">
                <Button variant="ghost">Tennis</Button>
              </Link>
              <Link href="/mma">
                <Button variant="ghost">MMA</Button>
              </Link>
              <Link href="/boxing">
                <Button variant="ghost">Boxing</Button>
              </Link>
              <Link href="/time-converter">
                <Button variant="secondary" className="bg-primary text-white">
                  Time Converter
                </Button>
              </Link>
            </div>
          </div>
          {/* <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="p-3 bg-primary/20 rounded-xl text-primary">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">
                  Decimal Value
                </p>
                <div className="text-3xl font-bold font-mono text-white glow-text">
                  {decimalValue}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="p-3 bg-primary/20 rounded-xl text-primary">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">
                  MMA Fight Time
                </p>
                <div className="text-3xl font-bold font-mono text-white glow-text">
                  {mmaDecimalValue}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="p-3 bg-primary/20 rounded-xl text-primary">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">
                  Boxing Fight Time
                </p>
                <div className="text-3xl font-bold font-mono text-white glow-text">
                  {boxingDecimalValue}
                </div>
              </div>
            </div>
          </div> */}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="glass-panel p-8 space-y-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <ArrowRightLeft className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-white uppercase italic">
                  Time to Decimal
                </h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTime("")}
                className="h-8 border-white/10 hover:bg-white/5"
              >
                <RotateCcw className="w-3 h-3 mr-2" />
                Clear
              </Button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="time-input"
                  className="text-sm font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  Time (MM:SS)
                </Label>
                <Input
                  id="time-input"
                  placeholder="mm:ss"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="bg-black/40 border-white/10 text-2xl h-16 text-center font-mono focus:border-primary"
                />
                <p className="text-xs text-muted-foreground italic">
                  Format: Minutes:Seconds (e.g. 5:30 = 5.50)
                </p>
              </div>

              <div className="space-y-4">
                <textarea
                  readOnly
                  value={generateBreakdownText()}
                  className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground focus:outline-none resize-none"
                />
                <Button
                  onClick={copyToClipboard}
                  size="lg"
                  className="w-full text-lg h-14 bg-primary hover:bg-primary/90"
                >
                  <Share2 className="w-5 h-5 mr-2" />
                  Copy Breakdown
                </Button>
              </div>
            </div>
          </Card>

          <Card className="glass-panel p-8 space-y-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-white uppercase italic">
                  MMA Fight Time
                </h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setMmaTime("");
                  setMmaRound(1);
                }}
                className="h-8 border-white/10 hover:bg-white/5"
              >
                <RotateCcw className="w-3 h-3 mr-2" />
                Clear
              </Button>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Select Round
                </Label>
                <div className="flex flex-wrap gap-3">
                  {[1, 2, 3, 4, 5].map((round) => (
                    <div key={round} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id={`round-${round}`}
                        name="mma-round"
                        checked={mmaRound === round}
                        onChange={() => setMmaRound(round)}
                        className="w-4 h-4 border-white/20 text-primary focus:ring-primary bg-transparent"
                      />
                      <Label
                        htmlFor={`round-${round}`}
                        className="cursor-pointer font-bold"
                      >
                        R{round}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="mma-time-input"
                  className="text-sm font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  Time in Round (MM:SS)
                </Label>
                <Input
                  id="mma-time-input"
                  placeholder="mm:ss"
                  value={mmaTime}
                  onChange={(e) => setMmaTime(e.target.value)}
                  className="bg-black/40 border-white/10 text-2xl h-16 text-center font-mono focus:border-primary"
                />
              </div>

              <div className="space-y-4">
                <textarea
                  readOnly
                  value={generateMmaBreakdownText()}
                  className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground focus:outline-none resize-none"
                />
                <Button
                  onClick={copyMmaToClipboard}
                  size="lg"
                  className="w-full text-lg h-14 bg-primary hover:bg-primary/90"
                >
                  <Share2 className="w-5 h-5 mr-2" />
                  Copy MMA Breakdown
                </Button>
              </div>
            </div>
          </Card>

          <Card className="glass-panel p-8 space-y-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-white uppercase italic">
                  Boxing Fight Time
                </h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setBoxingTime("");
                  setBoxingRound(1);
                }}
                className="h-8 border-white/10 hover:bg-white/5"
              >
                <RotateCcw className="w-3 h-3 mr-2" />
                Clear
              </Button>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Select Round
                </Label>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((round) => (
                    <div key={round} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id={`boxing-round-${round}`}
                        name="boxing-round"
                        checked={boxingRound === round}
                        onChange={() => setBoxingRound(round)}
                        className="w-4 h-4 border-white/20 text-primary focus:ring-primary bg-transparent"
                      />
                      <Label
                        htmlFor={`boxing-round-${round}`}
                        className="cursor-pointer font-bold text-xs"
                      >
                        R{round}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="boxing-time-input"
                  className="text-sm font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  Time in Round (MM:SS)
                </Label>
                <Input
                  id="boxing-time-input"
                  placeholder="mm:ss"
                  value={boxingTime}
                  onChange={(e) => setBoxingTime(e.target.value)}
                  className="bg-black/40 border-white/10 text-2xl h-16 text-center font-mono focus:border-primary"
                />
              </div>

              <div className="space-y-4">
                <textarea
                  readOnly
                  value={generateBoxingBreakdownText()}
                  className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground focus:outline-none resize-none"
                />
                <Button
                  onClick={copyBoxingToClipboard}
                  size="lg"
                  className="w-full text-lg h-14 bg-primary hover:bg-primary/90"
                >
                  <Share2 className="w-5 h-5 mr-2" />
                  Copy Boxing Breakdown
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
