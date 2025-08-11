import { Switch, Route } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import Navigation from "@/components/Navigation";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import Content from "@/pages/Content";
import List from "@/pages/List";
import Merchandiser from "@/pages/Merchandiser";
import Tentang from "@/pages/Tentang";
import VideoPlayer from "@/pages/VideoPlayer";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Dashboard} />
          <Route path="/content" component={Content} />
          <Route path="/list" component={List} />
          <Route path="/merchandiser" component={Merchandiser} />
          <Route path="/tentang" component={Tentang} />
          <Route path="/video" component={VideoPlayer} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <div className="relative">
      <Router />
      {!isLoading && isAuthenticated && <Navigation />}
    </div>
  );
}

export default App;
