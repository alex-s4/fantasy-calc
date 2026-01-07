import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/Dashboard";
import BaseballPage from "@/pages/BaseballPage";
import FootballPage from "@/pages/FootballPage";
import TennisPage from "@/pages/TennisPage";
import MMAPage from "@/pages/MMAPage";
import BoxingPage from "@/pages/BoxingPage";
import TimeConverterPage from "@/pages/TimeConverterPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/baseball" component={BaseballPage} />
      <Route path="/football" component={FootballPage} />
      <Route path="/tennis" component={TennisPage} />
      <Route path="/mma" component={MMAPage} />
      <Route path="/boxing" component={BoxingPage} />
      <Route path="/time-converter" component={TimeConverterPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
