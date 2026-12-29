import type { Metadata } from 'next'
import Link from 'next/link'

// The privacy policy Google asks for on the "rclone personal backup" sign-in app.
// Reached only by its address: no menu links to it, and search engines are asked to skip it.
export const metadata: Metadata = {
  title: 'Privacy: rclone personal backup | LHFP',
  description:
    'How rclone personal backup, a private backup tool with one user, handles data.',
  robots: { index: false, follow: false },
}

export default function BackupToolPrivacyPage() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-primary mb-8 text-3xl font-bold md:text-4xl">
          Privacy: rclone personal backup
        </h1>
        <div className="text-secondary space-y-6 text-lg leading-relaxed">
          <p>
            This is a private backup tool with one user, its owner. It
            isn&apos;t offered to anyone else.
          </p>
          <p>
            With the owner&apos;s permission, it reads files in the owner&apos;s
            own Google Drive and saves copies to storage the owner controls. Its
            access is read-only, so it can&apos;t change or delete anything in
            Drive. It doesn&apos;t sell the data or send it to anyone else.
          </p>
          <p>
            The owner can remove its access at any time in their Google Account
            settings. Questions can go through this site&apos;s{' '}
            <Link href="/contact" className="text-primary underline">
              contact page
            </Link>
            .
          </p>
          <p className="text-muted-foreground text-sm">
            Last updated December 29, 2026
          </p>
        </div>
      </div>
    </section>
  )
}
