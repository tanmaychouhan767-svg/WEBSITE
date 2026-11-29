# Secure portfolio intake

Use the [portfolio manifest](../v4.1-portfolio-intake.md) and keep signed approvals and any unpublished originals outside the repository and public build. Store only opaque approval references in the manifest. Review the final export, alt text, captions and transcript for private or identifying details. Obtain client and participant consent before publishing.

- Use `public/work/<project-slug>/<filename>` and reference every file in the manifest. Slugs and filenames are lowercase and hyphenated. The validator rejects symlinks, nested folders, unlisted files and nonlocal URLs.
- Publish WebP or AVIF images up to 8 MiB each, with dimensions from 1 to 6,000 pixels per axis. Use size-appropriate thumbnails. Publish MP4 or WebM video up to 80 MiB and UTF-8 WebVTT captions up to 256 KiB. The build checks container signatures and declared image dimensions. It does not decode every file or establish that the supplied dimensions match the file.
- Re-encode approved exports in a trusted editor with metadata stripping enabled. Strip EXIF, GPS, device serials, user names, comments, embedded attachments and unrelated tracks. Inspect the export with a metadata viewer and perform an approved malware scan before adding it to the public tree. Check for readable faces or documents in frames and thumbnails.
- Keep consent records, invoices, releases, client briefs and original source footage in a private access-controlled location. Public paths, including unlinked paths, are reachable by anyone with the URL.
