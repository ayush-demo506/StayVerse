# Vercel Deployment Guide for StayVerse

This guide will help you deploy your StayVerse application to Vercel in simple steps.

---

## 📋 Prerequisites

Before you start, make sure you have:

1. **A Vercel Account** → Sign up at [vercel.com](https://vercel.com)
2. **GitHub Account** → Your code should be on GitHub
3. **Git installed** → For pushing code to GitHub
4. **Environment variables ready** (see below)

---

## ⚙️ Step 1: Prepare Your Environment Variables

You need to set the following environment variables on Vercel. Gather these values:

### Required Variables:
- **`ATLASDB_URL`** → Your MongoDB Atlas connection string
  - Format: `mongodb+srv://username:password@cluster.mongodb.net/databasename`
  - Get it from MongoDB Atlas → Connection String

- **`SECRET`** → Secret key for session (create a random string)
  - Example: Use an online tool or run: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

- **`CLOUDINARY_NAME`** → Your Cloudinary cloud name
- **`CLOUDINARY_KEY`** → Your Cloudinary API key
- **`CLOUDINARY_SECRET`** → Your Cloudinary API secret
- **`MAPBOX_TOKEN`** → Your Mapbox API token

---

## 🚀 Step 2: Push Your Code to GitHub

### If you haven't done this yet:

```bash
# 1. Initialize git (if not already done)
git init

# 2. Add all files
git add .

# 3. Create initial commit
git commit -m "Initial commit - ready for Vercel deployment"

# 4. Add your GitHub repository (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# 5. Push to GitHub
git branch -M main
git push -u origin main
```

### If your code is already on GitHub:
Just make sure your latest changes are pushed:
```bash
git add .
git commit -m "Update for Vercel deployment"
git push
```

---

## 📱 Step 3: Deploy to Vercel

### Method 1: Using Vercel Dashboard (Easiest) ✅

1. **Go to [vercel.com/dashboard](https://vercel.com/dashboard)**
2. **Click "Add New..." → "Project"**
3. **Select "Import Git Repository"**
4. **Choose your GitHub repository** (connect if needed)
5. **Click "Import"**

#### Configure Environment Variables:
6. In the "Environment Variables" section, add all your variables:
   - Click "Add"
   - Enter variable name (e.g., `ATLASDB_URL`)
   - Enter the value
   - Click "Add" again for each variable

7. **Click "Deploy"** and wait for it to complete ✨

### Method 2: Using Vercel CLI (Advanced)

```bash
# 1. Install Vercel CLI globally
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy your project
vercel

# 4. Follow the prompts and add environment variables when asked
```

---

## ✅ Step 4: Verify Deployment

After deployment completes:

1. **Check the deployment URL** (Vercel shows it)
2. **Visit your live site** → Click the link in Vercel dashboard
3. **Test basic functionality**:
   - Can you see the homepage?
   - Can you log in?
   - Can you create listings?

---

## 🐛 Troubleshooting

### Issue: "ATLASDB_URL environment variable is not set"
**Solution:** 
- Go to Vercel Project Settings → Environment Variables
- Ensure `ATLASDB_URL` is added and saved
- Redeploy: Click "Deployments" → Click the latest → Click "Redeploy"

### Issue: "Cannot connect to MongoDB"
**Solution:**
- Verify MongoDB Atlas connection string is correct
- Check MongoDB Atlas IP whitelist includes Vercel's IPs
  - In MongoDB Atlas → Network Access → Add "0.0.0.0/0" (allows all)
  - Or better: Use Vercel's IP addresses if available

### Issue: "Images not uploading / Cloudinary error"
**Solution:**
- Verify `CLOUDINARY_NAME`, `CLOUDINARY_KEY`, `CLOUDINARY_SECRET` are correct
- Check your Cloudinary account settings

### Issue: "Map not showing"
**Solution:**
- Verify `MAPBOX_TOKEN` is correct and added as environment variable

### Issue: "500 Error / Blank Page"
**Solution:**
- Check Vercel logs: Go to "Deployments" → Recent deployment → "View Logs"
- Look for error messages
- Fix the error locally and push to GitHub
- Vercel will auto-redeploy

---

## 🔄 Future Updates

After deployment, whenever you push changes to GitHub:

```bash
git add .
git commit -m "Your commit message"
git push
```

**Vercel automatically redeploys** your site! 🎉

---

## 📚 Additional Resources

- **Vercel Documentation**: https://vercel.com/docs
- **Express.js on Vercel**: https://vercel.com/guides/using-express-with-vercel
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Cloudinary**: https://cloudinary.com/
- **Mapbox**: https://www.mapbox.com/

---

## ❓ Quick FAQ

**Q: Do I need to change my code?**
A: Mostly no! I've already updated `app.js` and created `vercel.json` for you.

**Q: Will my database work on Vercel?**
A: Yes! MongoDB Atlas works perfectly with Vercel.

**Q: Can I use custom domain?**
A: Yes! In Vercel dashboard → Project Settings → Domains

**Q: Is it free?**
A: Vercel has a free tier. Upgrade to pro if needed later.

**Q: How do I update environment variables?**
A: Go to Project Settings → Environment Variables → Edit and save → Redeploy

---

## 🎯 Next Steps

1. ✅ Make sure all environment variables are correct
2. ✅ Push your code to GitHub
3. ✅ Connect GitHub to Vercel
4. ✅ Set environment variables in Vercel
5. ✅ Deploy and test!

**You're all set! Your app is now ready for Vercel deployment.** 🚀
