# Specification

## Summary
**Goal:** Build a mobile-responsive, SEO-friendly Elite Serve corporate website with lead capture forms, user accounts, and admin/user dashboards, including admin-editable site content and no email notifications.

**Planned changes:**
- Create a premium, clean, mobile-responsive marketing site with shared header/footer navigation and per-page SEO metadata support.
- Apply the Elite Serve brand theme using the palette (#121212, #0A1F44, #BFC5CC) with consistent typography, spacing, and component styles.
- Implement public pages: Home, About Us, Services, Pricing, Terms & Conditions, Contact Us; include required sections, CTAs, and a configurable LinkedIn link.
- Add a site-wide floating WhatsApp button that opens a configurable WhatsApp deep link.
- Build and validate a Contact Us enquiry form (Name, Email, Phone, Message) that submits to backend storage for admin review.
- Build and validate a “Want to Hire” registration/service request form (Full Name, Date of Birth, Phone Number, Email Address, Occupation, Salary) persisted in backend storage.
- Implement user signup/login/logout with secure password storage and a basic user dashboard to view submitted registration details (read-only).
- Implement admin authentication and an admin dashboard to view/manage enquiries and registrations/requests, with filtering and optional CSV export.
- Add an admin-editable content model for key site sections (hero/about/services/pricing/contact/social/WhatsApp) and render public pages from saved content.
- Enforce security/performance basics: backend + frontend validation, basic spam protection on public forms, secure session handling, and optimized asset loading.
- Ensure no email notification functionality is implemented.

**User-visible outcome:** Visitors can browse a polished Elite Serve website, submit enquiries and service requests, and contact via WhatsApp/LinkedIn; users can register and log in to view their submitted details; admins can log in to review/filter/export submissions and update site copy via an admin panel.
