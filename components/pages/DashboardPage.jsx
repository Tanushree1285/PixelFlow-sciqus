import ImageCarousel from '../ImageCarousel';
import TextInfoCard from '../TextInfoCard';
import SliderCarousel from '../SliderCarousel';
import MixedContentGrid from '../MixedContentGrid';
import CTAButtons from '../CTAButtons';
import TestimonialSlider from '../TestimonialSlider';

export default function DashboardPage() {
  return (
    <div className="w-full">
      {/* Fixed 360px row height so all 6 cards are identical in size */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6"
        style={{ gridAutoRows: '360px' }}
      >
        <ImageCarousel />
        <TextInfoCard />
        <SliderCarousel />
        <MixedContentGrid />
        <CTAButtons />
        <TestimonialSlider />
      </div>
    </div>
  );
}
