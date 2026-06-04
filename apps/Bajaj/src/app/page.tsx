import Button from "src/components/Button";
import MainContent from "../components/MainContent";

export default function HomePage() {
  return(
    <>
      <MainContent />
      <Button 
       variant="primary" 
       size="lg" 
       leftIcon={<svg>...</svg>}
       onClick={() => console.log('Clicked!')}
>
  Click Me
</Button>

    </>
  );
}
