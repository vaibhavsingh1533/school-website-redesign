import Button from "./components/common/Button";
import Container from "./components/common/Container";
import SectionTitle from "./components/common/SectionTitle";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-20">

      <Container>

        <SectionTitle
          subtitle="Welcome"
          title="School Website Redesign"
        />

        <div className="flex justify-center gap-5">

          <Button>
            Apply Now
          </Button>

          <Button type="secondary">
            Explore
          </Button>

        </div>

      </Container>

    </div>
  );
}

export default App;