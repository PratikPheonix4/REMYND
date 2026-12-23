import { Button } from '@/components/ui/button'
import { site } from '@/config/site'

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="mx-auto max-w-720 px-6">
        <div className="p-8 lg:p-12 border rounded-2xl bg-nearblack/5 text-center lg:text-left">
          <h2 className="text-2xl lg:text-3xl font-semibold leading-tight tracking-tight mb-4">
            Get in touch
          </h2>
          <p className="text-lg text-[#8b8a87] mb-6">
            Want to set up renewal reminders for your gym? Message us on WhatsApp or email.
          </p>
          <Button
            asChild
            variant="green"
            size="lg"
            className="w-full lg:w-auto mb-4"
          >
            <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer">
              💬 Message on WhatsApp
            </a>
          </Button>
          <p className="text-sm text-[#8b8a87]">
            {site.contact.name} ·{' '}
            <a href={`mailto:${site.contact.email}?subject=REMYND%20demo%20request`} className="underline">
              {site.contact.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
