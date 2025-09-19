import { HeroSection } from "../HeroSection";

export default function HeroSectionExample() {
  const handleGetStarted = () => {
    console.log('Get started clicked');
  };

  const handleExplore = () => {
    console.log('Explore clicked');
  };

  return (
    <HeroSection
      onGetStarted={handleGetStarted}
      onExplore={handleExplore}
    />
  );
}