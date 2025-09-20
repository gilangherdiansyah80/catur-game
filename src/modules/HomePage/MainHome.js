import ContentHome from "./ContentHome";
import LoadingScreen from "../../components/Elements/LoadingScreen";

const MainHome = () => {
  return (
    <main className="w-full h-screen bg-chess bg-cover flex items-center justify-center bg-no-repeat">
      <ContentHome />
    </main>
  );
};

export default MainHome;
