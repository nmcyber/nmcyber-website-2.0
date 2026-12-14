import { Card, CardContent } from '@/components/ui/card';
import { TESTIMONIALS } from '@/utils/constants';
import BlurElement from '../shared/blur-element';
import SpotlightCard from '../ui/SpotlightCard';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative px-4 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 md:mb-14">
          <div className="flex items-center justify-center md:justify-start gap-4 text-blue-300/80 mb-4 md:mb-6">
            <div className="h-px bg-accent/60 w-12 sm:w-16" />
            <span className="text-accent/80 text-sm font-bold font-plus-jakarta-sans leading-[14px] uppercase tracking-wider">
              TESTIMONIALS
            </span>
            <div className="h-px bg-accent/60 w-12 sm:w-16" />
          </div>
          <h2 className="gradient-heading2 text-center md:text-left pb-2">{TESTIMONIALS.title}</h2>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {TESTIMONIALS.testimonials.map((testimonial, index) => (
            <SpotlightCard
              key={testimonial.id ?? `${testimonial.author}-${index}`}
              className="!rounded-2xl custom-spotlight-card h-full"
              spotlightColor="rgba(0, 229, 255, 0.2)"
            >
              <Card className="relative h-full bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl p-0 hover:border-accent/40 transition-all duration-300">
                <CardContent className="relative z-20 flex flex-col justify-between h-full p-7 sm:p-10">
                  <div>
                    {/* Highlight Pill */}
                    {testimonial.highlight && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/25 mb-6">
                        <span className="size-1.5 rounded-full bg-accent shrink-0" />
                        <span className="text-xs font-medium text-accent tracking-wide">
                          {testimonial.highlight}
                        </span>
                      </div>
                    )}

                    {/* Testimonial Text */}
                    <blockquote className="text-base sm:text-lg text-white/90 leading-relaxed mb-8">
                      &ldquo;{testimonial.text}&rdquo;
                    </blockquote>
                  </div>

                  {/* Author Footer */}
                  <div className="pt-5 border-t border-white/10">
                    <div className="text-white font-semibold font-[Poppins] text-base">
                      {testimonial.author}
                    </div>
                    {testimonial.role && (
                      <div className="text-muted-foreground text-sm mt-0.5">{testimonial.role}</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Subtle Ambient Blur */}
      <BlurElement
        position="top"
        positionValue="10%"
        zIndex={-5}
        opacity={0.07}
        size="650px"
        blur="60px"
        className="right-0 top-[2%] pointer-events-none"
      />
    </section>
  );
}
