import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogArticle from "@/components/blog/BlogArticle";

const OG_IMAGE =
  "https://www.epicware.ai/assets/blog/moving-or-renaming-when-to-edit-a-google-business-profile/hero-modern-storefront-sign.jpg";

export const metadata: Metadata = {
  title: "Edit or Recreate Your Google Business Profile? Read This",
  description: "Moved, renamed or rebranded? Learn when to edit your Google Business Profile instead of starting over, and how to protect reviews and profile age.",
  alternates: { canonical: "https://www.epicware.ai/blog/moving-or-renaming-when-to-edit-a-google-business-profile" },
  openGraph: {
    images: [{ url: OG_IMAGE, width: 1260, height: 750, alt: "Modern storefront with glass entrance doors and an illuminated shop sign" }],
    title: "Edit or Recreate Your Google Business Profile? Read This | Epicware",
    description: "Moved, renamed or rebranded? Learn when to edit your Google Business Profile instead of starting over, and how to protect reviews and profile age.",
    url: "https://www.epicware.ai/blog/moving-or-renaming-when-to-edit-a-google-business-profile",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Moving or Renaming? When to Edit a Google Business Profile",
  "description": "Moved, renamed or rebranded? Learn when to edit your Google Business Profile instead of starting over, and how to protect reviews and profile age.",
  "datePublished": "2026-12-16",
  "author": { "@type": "Person", "name": "Vignesh", "url": "https://www.epicware.ai" },
  "publisher": { "@type": "Organization", "name": "Epicware Pte. Ltd.", "url": "https://www.epicware.ai" },
  "url": "https://www.epicware.ai/blog/moving-or-renaming-when-to-edit-a-google-business-profile"
};

export default function Post() {
  return (
    <BlogArticle
      schema={schema}
      ogImage={OG_IMAGE}
      ogImageWidth={1260}
      ogImageHeight={750}
      badge="GBP OPTIMISATION"
      h1="Moving or Renaming? When to Edit a Google Business Profile"
      author="Vignesh"
      authorRole="Founder, Epicware"
      publishDate="Dec 2026"
      readTime="11 min read"
      intro={
        <>
          <p>
            When you move a shop, change its name, or launch a new brand, the instinct to start over is
            expensive. A fresh listing may look tidy, but it discards the profile age and review history
            that competitors cannot buy. The real question is narrower: should you edit the existing
            profile or build a new one? Get it wrong and you either wipe out years of review equity or
            inherit a category you cannot rank under. This guide gives you an authoritative decision rule
            for owners who need a straight answer, not another checklist. You will learn why starting clean
            costs more than most owners expect; how to judge same entity, same address history, and same
            customers; and how to use an edit-or-create decision table. We then walk through the correct
            flows for moves and address changes, name and ownership changes, rebrands and category changes,
            plus the limited cases where a new profile is genuinely right. You will also see how to handle
            duplicates, unclaimed listings, reviews that did not transfer, why deleting a Google Business
            Profile is usually the wrong lever, and how to prepare before you change anything. Edit the
            listing you already have.
          </p>
        </>
      }
      body={
        <>
          <figure>
            <Image
              src="/assets/blog/moving-or-renaming-when-to-edit-a-google-business-profile/hero-modern-storefront-sign.jpg"
              alt="Modern storefront with glass entrance doors and an illuminated shop sign"
              width={1260}
              height={750}
              className="rounded-lg w-full"
              priority
            />
            <figcaption>Photo by Yiming Tang via Pexels</figcaption>
          </figure>

          <div className="not-prose rounded-xl border border-primary/20 bg-primary/5 px-5 py-4 mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">TL;DR</p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li>• A new listing throws away review history and profile age. Edit the existing profile unless the business has genuinely changed.</li>
              <li>• Apply three tests: the same legal entity, the same address history, and the same customers.</li>
              <li>• Moves, renames, ownership changes and minor rebrands are edits. A different entity, service or catchment is the rare case for a new profile.</li>
              <li>• During a fit-out or relocation, use the temporarily closed status rather than deleting the listing.</li>
              <li>• Before you touch any field, screenshot the listing, then change name, address, hours, categories and description in one pass.</li>
            </ul>
          </div>

          <h2>Why Starting Clean Costs More Than Most Owners Expect</h2>
          <p>
            Reviews are the most visible asset on any listing, and they do not follow an owner to a
            brand-new profile. A fresh listing opens at zero: no review history for customers to weigh, no
            past signals for Google to work from. Profile age, review count, photos, questions and answers,
            and inbound links all accumulate on one listing over time. Rebuilding any of them means
            re-earning it from scratch.
          </p>
          <p>
            Google&apos;s guidance is unusually direct: its help documentation states that owners{" "}
            <a href="https://support.google.com/business/answer/3098204?hl=en" target="_blank" rel="noopener noreferrer">
              should not create a new Business Profile because of a change in a physical location or ownership
            </a>.
          </p>
          <p>
            Google also permits only one profile per business, and running an old listing beside a new one
            can cause problems with how information displays across Maps and Search; duplicates can be{" "}
            <a href="https://support.google.com/business/answer/12756178?hl=en" target="_blank" rel="noopener noreferrer">
              suppressed from both entirely
            </a>.
          </p>
          <p>
            The damage stays quiet at first: split citations, customers calling a dead number, reviews
            landing on the wrong listing, and rankings that never rebuild the same way. Treat the existing
            listing as the asset it is, and review{" "}
            <Link href="/services/google-business-profile" className="text-primary font-medium hover:underline">
              what a complete profile needs
            </Link>{" "}
            before you touch a field.
          </p>

          <h2>The Decision Rule: Same Entity, Same Address History, Same Customers</h2>
          <p>
            The remaining question is narrower: does this change alter the business itself? Three questions
            settle almost every case.
          </p>
          <p>
            <strong>1. Is the legal entity the same?</strong> Same registered business, same tax and
            licensing records, and either the same owner or a handover under the same trading name.
            Google&apos;s guidance tells owners not to create a new profile for an ownership change, so all of
            these are edits.
          </p>
          <p>
            <strong>2. Does the address history carry over?</strong> A move is a change of address, not the
            birth of a business. Update the address field on the existing profile and re-verify if Google
            asks.
          </p>
          <p>
            <strong>3. Is it the same customer base?</strong> Same services, same catchment, same people
            walking in or booking. A move serving a genuinely different catchment is the one case worth
            treating as new, and that is a practical framework rather than stated Google policy.
          </p>
          <p>
            The rule cuts both ways. A second listing creates duplicates that compete with each other;
            editing a genuinely changed business inherits reviews that misrepresent it. Miss the mark badly
            enough and you may need to{" "}
            <Link href="/blog/google-business-profile-suspended-fix-it-before-you-appeal" className="text-primary font-medium hover:underline">
              fix a suspended profile
            </Link>{" "}
            before anything else.
          </p>

          <h2>Edit or Create: The Decision Table</h2>
          <p>
            With those three tests applied, the table below turns them into a quick reference. Treat it as
            practical guidance, not Google policy.
          </p>
          <table>
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Same name, new address in the same city and catchment</td>
                <td>Edit the address on the existing profile. This is standard relocation, and reviews normally travel with it.</td>
              </tr>
              <tr>
                <td>Minor name change, such as spacing, dropping a suffix, or using the trading name already on signage and stationery</td>
                <td>Edit the name field on the existing profile.</td>
              </tr>
              <tr>
                <td>Ownership change under the same name, including a sale, new manager, or family handover</td>
                <td>Edit the relevant fields on the existing profile.</td>
              </tr>
              <tr>
                <td>New legal entity with a new brand, a different core service, or a separate location serving an entirely different catchment</td>
                <td>Create a new profile, then close or mark the old one correctly.</td>
              </tr>
            </tbody>
          </table>
          <p>
            If the core service is changing, handle the category decision separately; see{" "}
            <Link href="/blog/clinic-google-categories" className="text-primary font-medium hover:underline">
              changing Google categories safely
            </Link>.
          </p>

          <h2>If You Are Editing: The Move and the Address Change</h2>
          <p>
            For the standard relocation case, open the existing profile and update the address field. Update
            the address field and, when you are done, make sure the listing still shows the same name. A
            same-name move generally keeps reviews attached, though hotels, golf courses and scenic
            attractions may be exceptions.
          </p>
          <p>
            After the move, keep the name, phone number and website identical everywhere the old address
            still appears, including directories, delivery platforms and industry listings. Stale citations
            otherwise compete with the new location and confuse customers. Re-verify when Google prompts you,
            and wait for the change to process before making further edits.
          </p>
          <p>
            Finally, check the status. A relocated business should display its new address, not a permanently
            closed label, or customers may read it as out of business. Reviews remain part of the listing you
            keep, which is why{" "}
            <Link href="/blog/review-management-singapore" className="text-primary font-medium hover:underline">
              review management for SMBs
            </Link>{" "}
            begins with protecting that history.
          </p>

          <h2>If You Are Editing: Name Changes and Ownership Changes</h2>
          <p>
            Address changes stay inside the listing. Name and ownership changes do the same, provided the
            profile name still matches the real-world name on the storefront, website and stationery, and the
            name customers use.{" "}
            <a href="https://support.google.com/business/answer/3038177?hl=en" target="_blank" rel="noopener noreferrer">
              Google&apos;s real-world naming rules
            </a>{" "}
            require that match; a dashboard-only name breaks it. Minor name changes, including changes at
            multi-location businesses, keep reviews, so most rebrands and refreshes sit in that safe band. A
            name change outside those criteria is treated as a new business, the line between editing a
            listing and surrendering its history. Decide that before touching the name field. Ownership
            changes do not remove reviews when the name stays the same, and a new owner can reply to older
            reviews to explain what changed, turning inherited criticism into visible evidence of improvement.
            Avoid folding service keywords into the name during a rebrand: keyword-stuffed names conflict with
            the real-world-name requirement and put the listing at risk. For wider{" "}
            <Link href="/blog" className="text-primary font-medium hover:underline">
              review and local SEO guidance
            </Link>
            , align the edit with a full profile review.
          </p>

          <h2>If You Are Editing: Rebrands and Category Changes</h2>
          <p>
            Beyond a simple rename, a fuller rebrand can feel like a relaunch. If the legal entity, address and
            customer base carry over, treat it as an identity update. Change the name, description, attributes
            and photos on the existing listing rather than abandoning the profile and its history.
          </p>
          <p>
            Categories are editable too. Google advises choosing the fewest categories that describe the
            overall core business, so a better-fitting category is an edit, not a rebuild.{" "}
            <Link href="/blog/secondary-categories-google-business" className="text-primary font-medium hover:underline">
              Audit your secondary categories
            </Link>{" "}
            rather than filling every slot.
          </p>
          <p>
            A genuine pivot needs more care. If a general workshop becomes a specialist detailing studio, the
            core service has changed. Judge that case with the three-question test, not by convenience, because
            it may belong to a new entity.
          </p>
          <p>
            Refresh the whole profile in one pass. A renamed listing still carrying old photos, old hours and
            old copy reads as neglected to customers and looks inconsistent to Google.
          </p>
          <p>
            Finish with a completeness check against a ranking-ready checklist. Epicware&apos;s Google Business
            Profile optimisation reviews the profile against fixed completeness and category criteria so nothing
            is left half-updated.
          </p>

          <h2>When Creating a New Profile Is Genuinely the Right Call</h2>
          <p>
            The narrow cases are a different legal entity with a different brand, a genuinely different core
            service, or a separate location built to serve its own catchment and customer base. Anything less
            belongs in the edit flow.
          </p>
          <p>
            For a truly new operation, use Google&apos;s own creation flow and set the new profile up from scratch.
            Do not repurpose a listing that belongs to another entity. If an unverified listing for the new
            entity already exists, claim the existing listing instead of building a duplicate; claiming returns
            an existing listing to the owner without splitting reviews and citations.
          </p>
          <p>
            Google determines the verification methods available to you, and some businesses need more than one.
            Prepare premises photos, signage shots, licensing and registration documents before you start. For
            broader local visibility prep, see these{" "}
            <Link href="/blog/seo-tips-small-business-owners" className="text-primary font-medium hover:underline">
              SEO tips for small businesses
            </Link>.
          </p>
          <p>
            Leave a clean trail. Update the old listing to reflect the move or mark it permanently closed, and
            keep its address and hours current until the new profile takes over.
          </p>

          <h2>Duplicates, Unclaimed Listings and Reviews That Did Not Transfer</h2>
          <p>
            Sometimes the mistake is already made: a second profile verified alongside the old one. Google&apos;s help
            documentation says an owner who unintentionally created and verified a new profile after a location or
            ownership change can contact Google to transfer reviews from the old profile to the new one. Do not let
            both listings run in parallel while that is sorted out. Duplicates are a policy problem as well as a
            display problem, so one listing has to win.
          </p>
          <p>
            One profile per business is the baseline, and a duplicate competes for the same queries and splits the
            review history. Where a duplicate exists, merge or remove it rather than letting both run.
          </p>
          <p>
            Check for duplicates nobody chose, too: user-generated listings and profiles left behind by a previous
            owner, which often still carry old addresses and their reviews. Multi-outlet brands meet this often, and{" "}
            <Link href="/blog/how-multi-outlet-singapore-brands-should-run-gbp-profiles" className="text-primary font-medium hover:underline">
              managing several outlets under one brand
            </Link>{" "}
            demands a clear record of which profile maps to which location.
          </p>
          <p>
            Document the request with both profile URLs, the business registration and a short explanation. Clear
            evidence shortens the back-and-forth.
          </p>

          <h2>Why Deleting a Google Business Profile Is Usually the Wrong Lever</h2>
          <p>
            Once duplicates are cleared, the temptation is to delete the listing outright. Before anyone deletes a
            Google Business Profile in a panic, know what disappears. Deleting a listing throws away the review base
            it has built, while reviews remain on profiles marked temporarily or permanently closed. Google confirms
            customers can review a temporarily closed business but not a permanently closed one. Those statuses exist
            to keep a listing alive while the business is in transition.
          </p>
          <p>
            Deletion suits a genuinely defunct entity, a confirmed duplicate, or a listing created in error. It is not
            the tool for a move, a rename or a change of hands. If the goal is to stop customers visiting the old
            address, update the address and apply the correct closed status. That achieves the same result without
            discarding the review base.
          </p>
          <p>
            For a fit-out or relocation, use temporarily closed. Keep hours, phone and messaging clear so customers
            know when to return, and log the date you set the status and the date Google reflects it, so the listing
            is not left closed longer than intended.
          </p>

          <h2>The Pre-Change Checklist</h2>
          <p>
            Whichever route the decision table points to, the pre-change checklist starts before any field is touched.
          </p>
          <ul>
            <li>
              <strong>Baseline:</strong> Screenshot or export the current listing: name, categories, hours, review
              count, photos, questions and answers. If a field, photo or review disappears, this is your only reliable
              reference.
            </li>
            <li>
              <strong>Entity and catchment:</strong> Confirm the legal entity, the registered address, and whether the
              new address serves the same customers. Write down which side of the decision table you are on.
            </li>
            <li>
              <strong>One-pass edit:</strong> Change name, address, hours, categories, description and attributes
              together. Keep name, address and phone identical on the website, signage, invoices and third-party
              directories.
            </li>
            <li>
              <strong>Aftercare:</strong> Re-verify when Google prompts. Record the date of the change and Google&apos;s
              response so you have a timeline if anything stalls. For several weeks, monitor for duplicates and check
              that new reviews land on the correct profile, not the old one.
            </li>
          </ul>

          <h2>Conclusion: Keep the Asset, Change the Details</h2>
          <p>
            Once the baseline is secure, the choice narrows to one question: does the asset carry over? If the legal
            entity, address history and customer base do, edit the existing profile. Review history and profile age are
            assets that effort alone cannot rebuild. Create a new profile only when the business is genuinely a
            different entity, a different service, or a separate physical location serving a different catchment.
            Everything else is an address update or a name update completed through the correct flow. Deletion is a
            last resort for defunct entities, confirmed duplicates and listings created in error; when a business is
            only in transition, use the closed statuses instead. Finally, update every field in the same pass,
            re-verify when Google asks, and check for duplicates afterwards. A half-finished edit is the most common
            way a good listing loses ground.
          </p>
        </>
      }
      ctaHref="/services/google-business-profile"
      ctaLabel="See GBP Optimisation Services"
      ctaContext="Epicware's Google Business Profile optimisation reviews your listing against a fixed completeness and category checklist before any move, rename or rebrand, so you edit with confidence instead of guessing."
      relatedPosts={[
        { title: "Google Business Profile Suspended? Fix It Before You Appeal", href: "/blog/google-business-profile-suspended-fix-it-before-you-appeal" },
        { title: "How Multi-Outlet Singapore Brands Should Run GBP Profiles", href: "/blog/how-multi-outlet-singapore-brands-should-run-gbp-profiles" },
        { title: "Don't Fill All Nine: Audit Your Google Business Secondary Categories", href: "/blog/secondary-categories-google-business" },
      ]}
    />
  );
}
