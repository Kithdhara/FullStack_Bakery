import { Hero } from '../components/home/Hero'
import { FeaturedMenu } from '../components/home/FeaturedMenu'
import { StoryBand } from '../components/home/StoryBand'
import { CoffeeStrip } from '../components/home/CoffeeStrip'
import { GalleryPreview } from '../components/home/GalleryPreview'
import { Testimonials } from '../components/home/Testimonials'
import { LocationsCTA } from '../components/home/LocationsCTA'
import { Newsletter } from '../components/home/Newsletter'

export function Home() {
  return (
    <>
      <Hero />
      <FeaturedMenu />
      <StoryBand />
      <CoffeeStrip />
      <GalleryPreview />
      <Testimonials />
      <LocationsCTA />
      <Newsletter />
    </>
  )
}
