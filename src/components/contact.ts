// Studio contact details: the one place they live. Shared by the navigation overlay, the team cards and profiles,
// and the contact section and footer, so a value changed here changes everywhere on the site.
//
// TODO(contact): confirm every value below before launch. Nothing here is invented: the address is the one the site
// already used (on the site's own domain, www.rootlabs.studio) and still needs confirming that the inbox exists.
// Anything left null is not shown anywhere until it is filled in.

// TODO(contact): confirm this inbox exists and is the one enquiries should go to.
export const EMAIL = 'hello@rootlabs.studio'

// TODO(contact): the studio's phone number, as it should be shown (e.g. '+420 …'), or leave null for none.
export const PHONE: string | null = null

// TODO(contact): the studio's real profile URLs. The site linked to the bare instagram.com / linkedin.com /
// dribbble.com home pages, which aren't contact details, so those are hidden until a real URL is set here.
const SOCIAL_PROFILES: { label: string; href: string | null }[] = [
  { label: 'Instagram', href: null },
  { label: 'LinkedIn', href: null },
]

export const SOCIALS = SOCIAL_PROFILES.filter((social): social is { label: string; href: string } => !!social.href)

/** tel: link for PHONE: digits and a leading + only. */
export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
