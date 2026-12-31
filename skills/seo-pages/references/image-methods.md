# Image methods

## AI images

1. Ask the user which image tool is connected to the agent tool, if `images.tool` is empty. Save it.
2. Write a prompt for each image. Include the subject from the draft and the site colors. If `core/style.md` exists, follow its section about images. Include the style of the site's existing images and the size of the block (common practice).
3. Do not show real people, real brands or real places as if they are real photos.
4. Give the file a short, descriptive name with hyphens, in the language of the page, for example `black-leather-office-chair.webp`. Google recommends descriptive file names.
5. Keep the AI marker of the image tool in the file metadata: the IPTC field Digital Source Type `trainedAlgorithmicMedia`. Add it if the tool does not add it. Google Merchant Center requires it for AI product images.
6. Upload the image to the CMS media library. Add the alt text.
7. Tell the user which images are AI images.

If no image tool is connected, use the designer brief method for this page and tell the user.

## Designer brief

Write `seo/image-briefs/<item_id>.md` with one section for each image:
- Place on the page and size
- Subject and message
- Style reference: 2 or 3 images from the site
- Colors and fonts from `core/style.md` if it exists, else from `reports.style`
- Alt text

Put a placeholder in the CMS draft until the designer delivers.

## Own images

Use this method for product, category and app pages. The best images there are the real ones.

1. Look in the media library of the CMS first, for example product photos in Shopify Files or in the product media.
2. Ask the user for the images that are not in the library, for example app screenshots or photos of the team and the location.
3. Do not use images from other sites. Do not make AI images of real products.
4. Write the alt text for each image. Describe what the image shows, for example the product name and the color.
5. Make large images smaller before the upload: 2,000 pixels wide or less (common practice).
6. Rename files with generic names (for example `IMG_1234.jpg`) to short, descriptive names before the upload. Use an `<img>` element for important images: Google does not index CSS background images.

## Motion graphic

1. Ask the user for the image. Do not use an image from another site.
2. Make a short animation (3 to 6 seconds, common practice) or a GIF in the site colors with the tools that the agent tool has.
3. Keep the file small: under 2 MB for a GIF (common practice). Also save a still image for slow connections.
4. Add the alt text. Do not put important text only in the animation.
