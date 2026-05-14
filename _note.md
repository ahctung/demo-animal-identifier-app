# UI in v0

`Prompt:`
`Can you help me create an animal and insect identifier app. Idea is that user can upload an image of an animal or insect, and the app will disaply information about the species shown. I want to build this on React Native for android and ios app. It will use Goggle Gemini API for processing the images.`

`Prompt:`
`can you list out the files that you have generated or modified for me to port your UI to another project`

At this point I manually:

- Copy over individual files
- Copy content of App.tsx to our app/(tabs)/index.tsx

---

---

# In Cursor

`Prompt:`
`can you have a check of the @app/(tabs)/index.tsx file, the main entry point to the app. Help me fix up some of the imports and references, by locating where the component is now`

this fixed up most of the reference issue

---

`Prompt:`
`Can you check the entire project, and see if there are any errors that needs to be fixed. Any missing packages that I need to install?`

this installed a few other expo related stuff missing. I then had to run a npm install outside in powershell to complete

at this point, I was able to run "npm start" to kick off the app, and use Expo Go to see it working on my phone!

---
Now let's add API

`Prompt:`
`Let's reiterate what we are tring to build. I want to create an animal and insect identifier app. Idea is that user can upload an image of an animal or insect, and the app will disaply information about the species shown. I want to build this on React Native for android and ios app. It will use Goggle Gemini API for processing the images.

We now have the basic UI to capture an image and provide a dummy data in responose.

We want to now begin implementing Goggle Gemini API to our app. So we can call the API to identify the animal image and provide accurate information. 

Please provide step by step guide.`

Followed the steps and setup Google Gemini API key etc.

`Prompt:`
`Let's implement step 4 - Add a small “Gemini service” module. I want to use the official @google/generative-ai package.`

Next AI suggested "Next step when you are ready: keep base64 / mimeType from pickFromGallery / takePhoto in screen state and call identifySpeciesFromImage from handleIdentify instead of the dummy timeout." and I allowed it to proceed.

At this point, we actually have an app (can test on phone), I can take photo/ look for a photo from gallery. Then analyse the photo using Gemini LLM (by default gemini-2.0-flash), then display the info.
