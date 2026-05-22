# Environment Variables Setup Guide

## What is this?
These are secret configuration values your app needs to run on Vercel. Think of them as passwords and API keys.

---

## 📝 Variables You Need to Set on Vercel

### 1. ATLASDB_URL (REQUIRED) 🔴
**What is it?** Your MongoDB database connection string

**Where to get it:**
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Log in to your account
- Click "Connect" on your cluster
- Choose "Connect your application"
- Copy the connection string
- Replace `<password>` with your MongoDB password

**Format:** 
```
mongodb+srv://username:password@cluster-name.mongodb.net/databasename
```

---

### 2. SECRET (REQUIRED) 🔴
**What is it?** A random secret key for encrypting sessions

**How to create it:**
Run this in your terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copy the output and use it as your SECRET value.

---

### 3. CLOUDINARY_NAME (REQUIRED) 🔴
**What is it?** Your Cloudinary cloud name (for uploading images)

**Where to get it:**
- Go to [cloudinary.com](https://cloudinary.com/)
- Sign up for free account
- Click on Dashboard
- Your "Cloud Name" is displayed at the top
- Copy it

**Example:** `du7r5kvfx` (your value will be different)

---

### 4. CLOUDINARY_KEY (REQUIRED) 🔴
**What is it?** Your Cloudinary API Key

**Where to get it:**
- In Cloudinary Dashboard
- Click "Settings" (gear icon)
- Go to "API Keys" tab
- Copy "API Key"

**Example:** `123456789012345` (your value will be different)

---

### 5. CLOUDINARY_SECRET (REQUIRED) 🔴
**What is it?** Your Cloudinary API Secret

**Where to get it:**
- In Cloudinary Dashboard
- Click "Settings" (gear icon)
- Go to "API Keys" tab
- Copy "API Secret"

**Example:** `abcDefGhijKLmnoPqrStUvwxYz` (your value will be different)

---

### 6. MAPBOX_TOKEN (REQUIRED) 🔴
**What is it?** Your Mapbox access token (for the map feature)

**Where to get it:**
- Go to [mapbox.com](https://www.mapbox.com/)
- Sign up for free
- Go to [Account → Tokens](https://account.mapbox.com/tokens/)
- Copy your "Default public token"

**Example:** `pk.eyJ1IjoiYWJjZGVmIiwiYSI6ImNraz...` (your value will be different)

---

## 🔧 How to Add These to Vercel

### On Vercel Dashboard:

1. Go to your project → **Settings**
2. Click **Environment Variables** (left sidebar)
3. For each variable:
   - **Name:** Type the variable name exactly (e.g., `ATLASDB_URL`)
   - **Value:** Paste the value from above
   - Click **Add**

4. **Save and Redeploy** your app

---

## 📋 Checklist

Before deploying, make sure you have:

- [ ] `ATLASDB_URL` - MongoDB connection string
- [ ] `SECRET` - Random secret key created
- [ ] `CLOUDINARY_NAME` - Your Cloudinary cloud name
- [ ] `CLOUDINARY_KEY` - Your Cloudinary API key
- [ ] `CLOUDINARY_SECRET` - Your Cloudinary API secret
- [ ] `MAPBOX_TOKEN` - Your Mapbox access token

---

## ⚠️ Important Security Notes

🔒 **NEVER** commit these values to GitHub
- They are in `.env` file which is git-ignored (safe)
- Never paste them in code files

🔒 **KEEP THEM SECRET**
- These are like passwords
- Anyone with these values can use your services and it costs money
- Only add them in Vercel (not in local .env if pushing to public repo)

---

## 🆘 If You Get an Error

**"Cannot access this service"** or **"Connection failed"**
- Check if the variable name is spelled EXACTLY correct (case-sensitive)
- Check if the value is copied completely without extra spaces
- Try redeploy after adding/fixing variables

**"Unauthorized" or "Invalid credentials"**
- Variable value is wrong
- Go back to the service (MongoDB, Cloudinary, Mapbox) and copy again

---

## ✅ All Set!

Once you've added all variables to Vercel, your app is ready to deploy! 🚀
