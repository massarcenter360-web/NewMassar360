# Massar360 - Quick Deployment Guide

## One-Click Deploy (Recommended)

### Using Firebase Console:
1. Open: https://console.firebase.google.com/project/massar-center/overview
2. Left panel: **Hosting** 
3. Click **Deploy site** button
4. Select folder: `.output/public`
5. Click **Deploy**

**Result**: Site goes live at `https://massar.web.app`

### Using CLI (if interactive works in your terminal):
```bash
cd C:\Users\nitro\Downloads\Telegram Desktop\MASSAR\massar360-extracted\massar360
npx firebase use massar-center
# Then either:
npx firebase-tools deploy --only hosting --project massar-center
# OR just: npx firebase hosting:deploy --project massar-center
```

## Manual File Upload (Alternative)

1. Go to Firebase Console > Hosting
2. Click **Get started** (if first time) or **Add site** → name: `massar`
3. In **Deploy settings**:
   - Root directory: `.output/public`
   - Framework: None (static HTML)
4. Click **Upload** and select all files from `.output/public/` folder
5. Click **Publish**

## Post-Deployment Checklist

✅ Visit: `https://massar.web.app`
✅ Verify homepage loads
✅ Test navigation: click About, Pillars, Contact links
✅ Test phone link: click `tel:+212661700663` (on mobile)
✅ Test WhatsApp: click WhatsApp link
✅ Contact form: submit a test message
✅ Check mobile view: resize browser or visit on phone
✅ Verify HTTPS lock icon

## Contact Form Test

After deployment, test the contact form:
1. Go to any page
2. Click "Contact" in the navbar
3. Fill in: Name, Email, Subject, Message
4. Click Submit
5. Should see success toast: "Message sent successfully!"
6. Check your Supabase dashboard to confirm message saved

## Rollback to Lovable

If needed, the original site is still at:
`https://massar360.lovable.app/`

**Note**: No automatic redirect exists. Update bookmarks manually.

## Need Help?

- Firebase Console: https://console.firebase.google.com/
- Hosting docs: https://firebase.google.com/docs/hosting
- Supabase docs: https://supabase.com/docs
- This project: See `FINAL_REPORT.md` for full details