const filenames={"/":"index.html","/about":"about.html","/menu":"menu.html","/bulk-orders":"bulk-orders.html","/cart":"cart.html","/checkout":"checkout.html","/contact":"contact.html","/404":"404.html"};
function localLinks(html){
 return html.replace(/href="(\/[^"]*)"/g,(original,url)=>{
  const [path,query]=url.split('?');
  return filenames[path]?'href="'+filenames[path]+(query?'?'+query:'')+'"':original;
 }).replaceAll('="/vendor/','="public/vendor/').replaceAll('src="/images/','src="public/images/');
}
const products = {
  "chapati": {
    "group": "Chapatis",
    "price": 20,
    "name": [
      "Normal Chapati",
      "சாதா சப்பாத்தி",
      "सादी चपाती"
    ],
    "plain": [
      "Whole-wheat flatbread",
      "கோதுமை ரொட்டி",
      "गेहूँ की रोटी"
    ],
    "description": [
      "Wheat dough is rolled thin and cooked on a hot griddle for a soft bread with toasted spots.",
      "கோதுமை மாவை மெல்லிய வட்டமாகத் தேய்த்து சூடான தவாவில் சுடுவதால் மென்மையான ரொட்டி கிடைக்கிறது.",
      "गेहूँ के आटे की पतली रोटी तवे पर सेंकी जाती है। यह मुलायम होती है और इस पर हल्की चित्तियाँ पड़ती हैं।"
    ],
    "ingredients": [
      "Whole-wheat flour, water",
      "முழுக் கோதுமை மாவு, தண்ணீர்",
      "साबुत गेहूँ का आटा, पानी"
    ],
    "region": "North India",
    "allergen": "Contains wheat.",
    "pair": "aloo"
  },
  "lauki": {
    "group": "Paid Sabjis",
    "price": 100,
    "name": [
      "Lauki Sabji",
      "லௌகி சப்ஜி",
      "लौकी की सब्ज़ी"
    ],
    "plain": [
      "Bottle gourd curry",
      "சுரைக்காய் கறி",
      "लौकी की तरी"
    ],
    "description": [
      "Bottle gourd softens as it simmers with spices and takes on the flavour of the gravy.",
      "சுரைக்காய் மசாலாவுடன் மெதுவாக வெந்து குழம்பின் சுவையை உறிஞ்சுகிறது.",
      "लौकी मसालों के साथ धीमी आँच पर पककर नरम होती है और तरी का स्वाद सोख लेती है।"
    ],
    "ingredients": [
      "Bottle gourd, spices",
      "சுரைக்காய், மசாலா",
      "लौकी, मसाले"
    ],
    "region": "North India",
    "allergen": "",
    "pair": "chapati"
  },
  "aloo": {
    "group": "Sabjis",
    "price": 0,
    "name": [
      "Aloo Tamatar Sabji",
      "ஆலு தக்காளி சப்ஜி",
      "आलू टमाटर की सब्ज़ी"
    ],
    "plain": [
      "Potato and tomato curry",
      "உருளைக்கிழங்கு தக்காளிக் குழம்பு",
      "आलू और टमाटर की तरी"
    ],
    "description": [
      "Soft potatoes simmered in a tangy tomato gravy.",
      "தக்காளிக் குழம்பில் வெந்த மென்மையான உருளைக்கிழங்கு.",
      "खट्टी टमाटर की तरी में पके मुलायम आलू।"
    ],
    "ingredients": [
      "Potatoes, tomatoes, spices",
      "உருளைக்கிழங்கு, தக்காளி, மசாலா",
      "आलू, टमाटर, मसाले"
    ],
    "region": "North India",
    "allergen": "",
    "pair": "chapati"
  },
  "gobi": {
    "group": "Paid Sabjis",
    "price": 150,
    "name": [
      "Gobi Sabji",
      "கோபி சப்ஜி",
      "गोभी की सब्ज़ी"
    ],
    "plain": [
      "Cauliflower curry",
      "காலிஃபிளவர் கறி",
      "फूलगोभी की सब्ज़ी"
    ],
    "description": [
      "Cauliflower florets cook with masala that clings to their branching tips.",
      "காலிஃபிளவர் பூக்களை மசாலாவுடன் வேகவைக்கும்போது மசாலா பூக்களில் நன்கு படிகிறது.",
      "फूलगोभी के छोटे फूल मसालों के साथ पकते हैं और उनके सिरों पर मसाला अच्छी तरह चिपकता है।"
    ],
    "ingredients": [
      "Cauliflower, masala",
      "காலிஃபிளவர், மசாலா",
      "फूलगोभी, मसाले"
    ],
    "region": "North India",
    "allergen": "",
    "pair": "chapati"
  },
  "bhindi": {
    "group": "Paid Sabjis",
    "price": 100,
    "name": [
      "Bhindi Sabji",
      "பிண்டி சப்ஜி",
      "भिंडी की सब्ज़ी"
    ],
    "plain": [
      "Ladies’ finger with onions",
      "வெண்டைக்காய் வெங்காய வதக்கல்",
      "भिंडी प्याज़"
    ],
    "description": [
      "Sliced okra is pan-cooked with onions and turmeric for a savoury, lightly sweet bite.",
      "வெண்டைக்காயை நறுக்கி வெங்காயம், மஞ்சளுடன் வதக்குவதால் லேசான இனிப்புடன் சுவையாக இருக்கும்.",
      "कटी भिंडी को प्याज़ और हल्दी के साथ कड़ाही में पकाया जाता है। प्याज़ इसमें हल्की मिठास देता है।"
    ],
    "ingredients": [
      "Okra, onion, turmeric",
      "வெண்டைக்காய், வெங்காயம், மஞ்சள்",
      "भिंडी, प्याज़, हल्दी"
    ],
    "region": "North India",
    "allergen": "",
    "pair": "chapati"
  },
  "karela": {
    "group": "Paid Sabjis",
    "price": 150,
    "name": [
      "Karela Sabji",
      "கரேலா சப்ஜி",
      "करेले की सब्ज़ी"
    ],
    "plain": [
      "Spiced bitter gourd",
      "பாகற்காய் கறி",
      "मसालेदार करेला"
    ],
    "description": [
      "Ridges of bitter gourd hold the spices. Its distinctive bitter flavour comes through even after cooking.",
      "பாகற்காயின் மேடுபள்ளங்களில் மசாலா படியும். வெந்த பின்னும் அதன் தனித்துவமான கசப்பு இருக்கும்.",
      "करेले की धारियों में मसाला बस जाता है। पकने के बाद भी इसका खास कड़वापन रहता है।"
    ],
    "ingredients": [
      "Bitter gourd, spices",
      "பாகற்காய், மசாலா",
      "करेला, मसाले"
    ],
    "region": "North India",
    "allergen": "",
    "pair": "chapati"
  },
  "dal": {
    "group": "Sabjis",
    "price": 0,
    "name": [
      "Dal Fry",
      "தால் ஃப்ரை",
      "दाल फ्राई"
    ],
    "plain": [
      "Tempered yellow lentils",
      "தாளித்த மஞ்சள் பருப்பு",
      "तड़के वाली पीली दाल"
    ],
    "description": [
      "Yellow lentils are cooked until soft, then finished with tomato and a fragrant spice tempering called tadka.",
      "மஞ்சள் பருப்பை மென்மையாக வேகவைத்து தக்காளி, மணமிக்க மசாலாத் தாளிப்புடன் சேர்க்கிறோம்.",
      "पीली दाल को नरम होने तक पकाकर टमाटर और खुशबूदार मसालों का तड़का दिया जाता है।"
    ],
    "ingredients": [
      "Yellow lentils, tomato, tempering spices",
      "மஞ்சள் பருப்பு, தக்காளி, தாளிப்பு மசாலா",
      "पीली दाल, टमाटर, तड़के के मसाले"
    ],
    "region": "Across India",
    "allergen": "",
    "pair": "chapati"
  },
  "gatte": {
    "group": "Paid Sabjis",
    "price": 150,
    "name": [
      "Gatte Ki Sabji",
      "கட்டே கி சப்ஜி",
      "गट्टे की सब्ज़ी"
    ],
    "plain": [
      "Gram flour dumpling curry",
      "கடலைமாவு உருண்டைக் குழம்பு",
      "बेसन के गट्टे"
    ],
    "description": [
      "Firm pieces of chickpea-flour dough simmer in a spiced yogurt gravy with a gentle tang.",
      "கடலைமாவுத் துண்டுகளை மசாலா கலந்த தயிர்க் குழம்பில் வேகவைக்கும் உணவு. லேசான புளிப்புச் சுவை இருக்கும்.",
      "बेसन के गट्टे मसालेदार दही की तरी में पकते हैं। गट्टों की बनावट ठोस और तरी हल्की खट्टी होती है।"
    ],
    "ingredients": [
      "Gram flour, yogurt, spices",
      "கடலை மாவு, தயிர், மசாலா",
      "बेसन, दही, मसाले"
    ],
    "region": "Rajasthan",
    "allergen": "Contains milk.",
    "pair": "chapati"
  },
  "aloo-pyaz": {
    "group": "Sabjis",
    "price": 0,
    "name": [
      "Aloo Pyaz Sabji",
      "ஆலு பியாஸ் சப்ஜி",
      "आलू प्याज़ की सब्ज़ी"
    ],
    "plain": [
      "Potato and onion curry",
      "உருளைக்கிழங்கு வெங்காயக் கறி",
      "आलू और प्याज़ की तरी"
    ],
    "description": [
      "Potatoes cook with onions and masala until the onions turn sweet and coat each piece.",
      "உருளைக்கிழங்கு, வெங்காயம், மசாலாவை ஒன்றாக வேகவைக்கும்போது வெங்காயம் இனிப்புச் சுவை தருகிறது.",
      "आलू प्याज़ और मसालों के साथ पकते हैं। पके प्याज़ की हल्की मिठास आलू में उतरती है।"
    ],
    "ingredients": [
      "Potatoes, onions, masala",
      "உருளைக்கிழங்கு, வெங்காயம், மசாலா",
      "आलू, प्याज़, मसाले"
    ],
    "region": "North India",
    "allergen": "",
    "pair": "chapati"
  },
  "paneer": {
    "group": "Premium Sabjis",
    "price": 300,
    "name": [
      "Matar Paneer",
      "மட்டர் பனீர்",
      "मटर पनीर"
    ],
    "plain": [
      "Cottage cheese and green pea curry",
      "பனீர் பட்டாணிக் குழம்பு",
      "पनीर और हरे मटर की तरी"
    ],
    "description": [
      "Soft paneer cubes and green peas simmer in a rich tomato gravy. The peas add little bursts of sweetness.",
      "மென்மையான பனீர் துண்டுகளும் பச்சைப் பட்டாணியும் தக்காளிக் குழம்பில் வெந்து லேசான இனிப்பைத் தரும்.",
      "नरम पनीर और हरे मटर गाढ़ी टमाटर की तरी में पकते हैं। मटर हल्की मिठास देते हैं।"
    ],
    "ingredients": [
      "Paneer, peas, tomato",
      "பனீர், பட்டாணி, தக்காளி",
      "पनीर, मटर, टमाटर"
    ],
    "region": "North India",
    "allergen": "Contains milk.",
    "pair": "chapati"
  },
  "mix-veg": {
    "group": "Premium Sabjis",
    "price": 260,
    "name": [
      "Mix Veg Sabji",
      "மிக்ஸ் வெஜ் சப்ஜி",
      "मिक्स वेज सब्ज़ी"
    ],
    "plain": [
      "Mixed seasonal vegetable curry",
      "பருவகாலக் காய்கறிக் குழம்பு",
      "मौसमी सब्ज़ियों की तरी"
    ],
    "description": [
      "Seasonal vegetables are cooked together in masala gravy. Each vegetable brings a different bite.",
      "பருவகாலக் காய்கறிகளை மசாலாக் குழம்பில் சேர்த்து சமைப்பதால் ஒவ்வொரு காயும் தனிச் சுவையும் பதமும் தரும்.",
      "मौसमी सब्ज़ियाँ मसालेदार तरी में एक साथ पकती हैं। हर सब्ज़ी की अपनी बनावट होती है।"
    ],
    "ingredients": [
      "Seasonal vegetables, masala",
      "பருவகாலக் காய்கறிகள், மசாலா",
      "मौसमी सब्ज़ियाँ, मसाले"
    ],
    "region": "North India",
    "allergen": "",
    "pair": "chapati"
  },
  "dahi": {
    "group": "Sides",
    "price": 10,
    "name": [
      "Dahi",
      "தஹி",
      "दही"
    ],
    "plain": [
      "Plain curd",
      "தயிர்",
      "सादा दही"
    ],
    "description": [
      "Milk is cultured into smooth, gently tangy curd. Spoon it alongside a spiced sabji.",
      "பாலை உறையவைத்தால் மென்மையான, லேசான புளிப்புள்ள தயிர் கிடைக்கும். மசாலாக் கறியுடன் சேர்த்துச் சாப்பிடலாம்.",
      "दूध को जमाकर मुलायम और हल्का खट्टा दही बनाया जाता है। इसे मसालेदार सब्ज़ी के साथ लें।"
    ],
    "ingredients": [
      "Cultured milk",
      "உறையவைத்த பால்",
      "जमाया हुआ दूध"
    ],
    "region": "Across India",
    "allergen": "Contains milk.",
    "pair": "chapati"
  },
  "raita": {
    "group": "Sides",
    "price": 100,
    "name": [
      "Rajasthani Raita",
      "ராஜஸ்தானி ராய்த்தா",
      "राजस्थानी रायता"
    ],
    "plain": [
      "Seasoned curd",
      "மசாலாத் தயிர்",
      "मसाले वाला दही"
    ],
    "description": [
      "Curd is stirred with traditional seasonings for a cool, gently tangy side served with chapati and curry.",
      "தயிரில் பாரம்பரிய மசாலாவைக் கலந்து சப்பாத்தி, கறியுடன் பரிமாறும் லேசான புளிப்புள்ள துணை உணவு.",
      "दही में पारंपरिक मसाले मिलाकर बनाया गया हल्का खट्टा और ठंडा साथ, जो चपाती और सब्ज़ी के साथ परोसा जाता है।"
    ],
    "ingredients": [
      "Curd, seasonings",
      "தயிர், மசாலா",
      "दही, मसाले"
    ],
    "region": "Rajasthan",
    "allergen": "Contains milk.",
    "pair": "chapati"
  },
  "aloo-paratha": {
    "group": "Parathas",
    "price": 60,
    "name": [
      "Aloo Paratha",
      "ஆலு பராத்தா",
      "आलू पराठा"
    ],
    "plain": [
      "Potato-stuffed flatbread",
      "உருளைக்கிழங்கு அடைத்த ரொட்டி",
      "आलू भरी रोटी"
    ],
    "description": [
      "Wheat dough wraps around spiced mashed potatoes. The bread is rolled out and griddle-roasted, with a soft savoury centre and toasted spots.",
      "கோதுமை மாவிற்குள் மசாலா உருளைக்கிழங்கை வைத்து தேய்த்து தவாவில் சுடுவார்கள். உள்ளே மென்மையாக இருக்கும்.",
      "गेहूँ की लोई में मसालेदार मसला आलू भरकर बेलते हैं और तवे पर सेंकते हैं। बीच का हिस्सा नरम रहता है।"
    ],
    "ingredients": [
      "Wheat flour, potato, spices",
      "கோதுமை மாவு, உருளைக்கிழங்கு, மசாலா",
      "गेहूँ का आटा, आलू, मसाले"
    ],
    "region": "North India",
    "allergen": "Contains wheat.",
    "pair": "dahi"
  },
  "saadha-paratha": {
    "group": "Parathas",
    "price": 40,
    "name": [
      "Saadha Paratha",
      "சாதா பராத்தா",
      "सादा पराठा"
    ],
    "plain": [
      "Plain layered wheat flatbread",
      "அடுக்கு கோதுமை ரொட்டி",
      "परतदार गेहूँ की रोटी"
    ],
    "description": [
      "Folded wheat dough forms soft layers that pull apart easily. The plain, golden-brown bread is ideal for scooping up a spoonful of curry.",
      "மடித்த கோதுமை மாவைச் சுடுவதால் எளிதில் பிரியும் மென்மையான அடுக்குகள் உருவாகும். குழம்புடன் சாப்பிட ஏற்றது.",
      "गेहूँ का आटा मोड़कर सेंकने से मुलायम परतें बनती हैं। सुनहरे पराठे का टुकड़ा तोड़कर सब्ज़ी के साथ खाएँ।"
    ],
    "ingredients": [
      "Wheat flour, water",
      "கோதுமை மாவு, தண்ணீர்",
      "गेहूँ का आटा, पानी"
    ],
    "region": "North India",
    "allergen": "Contains wheat.",
    "pair": "dahi"
  },
  "ghee-chapati": {
    "group": "Chapatis",
    "price": 25,
    "name": [
      "Ghee Chapati",
      "நெய் சப்பாத்தி",
      "घी चपाती"
    ],
    "plain": [
      "Wheat flatbread with ghee",
      "நெய் தடவிய கோதுமை ரொட்டி",
      "घी लगी रोटी"
    ],
    "description": [
      "A soft chapati brushed with fragrant ghee after roasting.",
      "சுட்ட சப்பாத்தியில் மணமிக்க நெய் தடவப்படுகிறது.",
      "तवे पर सिकी मुलायम चपाती पर घी लगाया जाता है।"
    ],
    "ingredients": [
      "Wheat flour, ghee",
      "கோதுமை மாவு, நெய்",
      "गेहूँ का आटा, घी"
    ],
    "region": "North India",
    "allergen": "Contains wheat and milk.",
    "pair": "aloo"
  },
  "ghee-aloo-paratha": {
    "group": "Parathas",
    "price": 80,
    "name": [
      "Aloo Paratha with Ghee",
      "நெய் ஆலு பராத்தா",
      "घी वाला आलू पराठा"
    ],
    "plain": [
      "Potato flatbread with ghee",
      "நெய் உருளைக்கிழங்கு பராத்தா",
      "घी वाला आलू पराठा"
    ],
    "description": [
      "Spiced potato filling inside a griddle-roasted flatbread finished with ghee.",
      "மசாலா உருளைக்கிழங்கு நிரப்பி சுட்டு நெய் தடவிய பராத்தா.",
      "मसालेदार आलू भरकर सेंका पराठा, ऊपर से घी।"
    ],
    "ingredients": [
      "Wheat flour, potato, spices, ghee",
      "கோதுமை, உருளைக்கிழங்கு, மசாலா, நெய்",
      "गेहूँ, आलू, मसाले, घी"
    ],
    "region": "North India",
    "allergen": "Contains wheat and milk.",
    "pair": "dahi"
  },
  "besan-paratha": {
    "group": "Parathas",
    "price": 70,
    "name": [
      "Besan Paratha",
      "கடலை மாவு பராத்தா",
      "बेसन पराठा"
    ],
    "plain": [
      "Gram flour flatbread",
      "கடலை மாவு ரொட்டி",
      "बेसन की रोटी"
    ],
    "description": [
      "Gram flour gives this toasted savoury paratha its nutty flavour.",
      "கடலை மாவு இந்த பராத்தாவுக்குத் தனிச் சுவை தருகிறது.",
      "बेसन इस सिके हुए पराठे को अपना खास स्वाद देता है।"
    ],
    "ingredients": [
      "Gram flour, spices",
      "கடலை மாவு, மசாலா",
      "बेसन, मसाले"
    ],
    "region": "North India",
    "allergen": "",
    "pair": "dahi"
  },
  "paneer-paratha": {
    "group": "Parathas",
    "price": 80,
    "name": [
      "Paneer Paratha",
      "பனீர் பராத்தா",
      "पनीर पराठा"
    ],
    "plain": [
      "Cottage cheese stuffed flatbread",
      "பனீர் அடைத்த ரொட்டி",
      "पनीर भरी रोटी"
    ],
    "description": [
      "Crumbled paneer is wrapped in wheat dough and roasted until golden.",
      "கோதுமை மாவில் உதிர்த்த பனீர் நிரப்பி பொன்னிறமாகச் சுடப்படுகிறது.",
      "गेहूँ की लोई में भुरभुरा पनीर भरकर सुनहरा सेंकते हैं।"
    ],
    "ingredients": [
      "Wheat flour, paneer, spices",
      "கோதுமை, பனீர், மசாலா",
      "गेहूँ, पनीर, मसाले"
    ],
    "region": "North India",
    "allergen": "Contains wheat and milk.",
    "pair": "dahi"
  },
  "bujji": {
    "group": "Sides",
    "price": 50,
    "name": [
      "Rajasthani Bujji",
      "ராஜஸ்தானி புஜ்ஜி",
      "राजस्थानी बुज्जी"
    ],
    "plain": [
      "Tomato and onion side",
      "தக்காளி வெங்காயத் துணை உணவு",
      "टमाटर प्याज़ का सलाद"
    ],
    "description": [
      "Juicy chopped tomatoes, crisp red onion and cumin bring a fresh crunch to each bite.",
      "தக்காளி, மொறுமொறுப்பான வெங்காயம், சீரகம் சேர்ந்த புத்துணர்ச்சியான துணை உணவு.",
      "रसीले टमाटर, कुरकुरा लाल प्याज़ और जीरा मिलकर इसे ताज़ा स्वाद देते हैं।"
    ],
    "ingredients": [
      "Tomato, onion, cumin",
      "தக்காளி, வெங்காயம், சீரகம்",
      "टमाटर, प्याज़, जीरा"
    ],
    "region": "Rajasthan",
    "allergen": "",
    "pair": "chapati"
  }
};
// Public business information. Use international format for phone and WhatsApp.
// Add approved reviews as {name, en, ta, hi}; show only with customer permission.
const shop = {
  name: 'Sharmaji Foods', samplePrices: false, maxGuests: 50, minChapatis: 15, extraSabjiPrice: 100,
  prices: Object.fromEntries(Object.entries(products).map(([id,product])=>[id,product.price])),
  mapStyle:'https://tiles.openfreemap.org/styles/liberty', addressSearch:'https://nominatim.openstreetmap.org/search', reverseGeocoder: 'https://nominatim.openstreetmap.org/reverse', deliveryCharge: 40, deliveryAreas: [], phone: '+919626750414', whatsapp: '+919626750414', email: '',
  pickupAddress: '', leadHours: 12, reviews: []
};

const rows = `Choose one paratha variety (minimum 5 pieces)|ஒரே வகை பராத்தாவைத் தேர்வு செய்யுங்கள் (குறைந்தது 5)|एक प्रकार का पराठा चुनें (कम से कम 5)
Tomato chutney|தக்காளி சட்னி|टमाटर की चटनी
Food category|உணவு வகை|भोजन श्रेणी
Minimum|குறைந்தபட்சம்|न्यूनतम
pieces|துண்டுகள்|पीस
selected|தேர்வு செய்யப்பட்டது|चुने गए
Add|சேர்க்கவும்|और जोड़ें
more to continue|மேலும் சேர்த்துத் தொடரவும்|और जोड़कर आगे बढ़ें
Minimum met|குறைந்தபட்ச அளவு நிறைவு|न्यूनतम मात्रा पूरी
Unavailable until priced|விலை நிர்ணயித்த பின் கிடைக்கும்|कीमत तय होने पर उपलब्ध
Refresh location|இடத்தைப் புதுப்பிக்கவும்|लोकेशन फिर से लें
Search address|முகவரியைத் தேடுங்கள்|पता खोजें
No results. Try a nearby street or enter the address manually.|முடிவுகள் இல்லை. அருகிலுள்ள தெருவைத் தேடவும் அல்லது முகவரியை உள்ளிடவும்.|कोई परिणाम नहीं। पास की सड़क खोजें या पता खुद भरें।
Search unavailable. Enter your address manually.|தேடல் கிடைக்கவில்லை. முகவரியை உள்ளிடவும்.|खोज उपलब्ध नहीं है। पता खुद भरें।
Choose one category to rebuild your previous mixed order.|முந்தைய கலப்பு ஆர்டரை மீண்டும் அமைக்க ஒரு வகையைத் தேர்வுசெய்யவும்.|पिछला मिश्रित ऑर्डर दोबारा बनाने के लिए एक श्रेणी चुनें।
Rajasthani Bujji|ராஜஸ்தானி பஜ்ஜி|राजस्थानी बुज्जी
Please share the price and availability of Rajasthani Bujji.|ராஜஸ்தானி பஜ்ஜியின் விலையையும் கிடைக்குமா என்பதையும் தெரிவிக்கவும்.|राजस्थानी बुज्जी की कीमत और उपलब्धता बताइए।
Ask the kitchen for the price|விலையை சமையலறையிடம் கேளுங்கள்|रसोई से कीमत पूछें
Paid Sabjis|கட்டண சப்ஜிகள்|अलग मूल्य वाली सब्ज़ियाँ
Contains wheat and milk.|கோதுமை மற்றும் பால் உள்ளது.|गेहूँ और दूध शामिल हैं।
Get address from map|வரைபடத்திலிருந்து முகவரியைப் பெறவும்|नक्शे से पता लें
Finding address…|முகவரியைத் தேடுகிறோம்…|पता खोज रहे हैं…
Review the address below.|கீழே உள்ள முகவரியைச் சரிபார்க்கவும்.|नीचे पता जाँचें।
Address unavailable. Enter it below or share the pin.|முகவரி கிடைக்கவில்லை. கீழே உள்ளிடவும் அல்லது இடக் குறியைப் பகிரவும்.|पता उपलब्ध नहीं है। नीचे भरें या पिन साझा करें।
Open in Google Maps|Google வரைபடத்தில் திறக்கவும்|Google Maps में खोलें
Parathas|பராத்தாக்கள்|पराठे
per piece|ஒன்றுக்கு|प्रति पीस
South India|தென்னிந்தியா|दक्षिण भारत
Freshly prepared, just for you! Please place your order at least one day in advance. Same-day orders are not available, as we require sufficient time to prepare your food with care.|உங்களுக்காகப் புதிதாகச் சமைக்கிறோம்! குறைந்தது ஒரு நாள் முன்னதாக ஆர்டர் செய்யுங்கள். உணவை அக்கறையுடன் தயாரிக்க நேரம் தேவை என்பதால் அதே நாளில் ஆர்டர் செய்ய முடியாது.|आपके लिए ताज़ा भोजन बनाते हैं! कृपया कम से कम एक दिन पहले ऑर्डर करें। भोजन को ध्यान से तैयार करने के लिए समय चाहिए, इसलिए उसी दिन के ऑर्डर उपलब्ध नहीं हैं।
Choose tomorrow or later and an evening slot at least 12 hours ahead.|நாளை அல்லது அதற்குப் பிந்தைய தேதியில் குறைந்தது 12 மணி நேரத்திற்குப் பிறகான மாலை நேரத்தைத் தேர்வு செய்யுங்கள்.|कल या उसके बाद की तारीख और कम से कम 12 घंटे बाद का शाम का समय चुनें।
Delivery location|டெலிவரி இடம்|डिलीवरी का स्थान
Use My Current Location|எனது தற்போதைய இடத்தைப் பயன்படுத்து|मेरी वर्तमान लोकेशन लें
Enter Address Manually|முகவரியை உள்ளிடுங்கள்|पता खुद भरें
Delivery pin|டெலிவரி வரைபடக் குறி|डिलीवरी का मैप पिन
Confirm delivery pin|வரைபடக் குறியை உறுதிசெய்|डिलीवरी पिन की पुष्टि करें
Confirm your delivery pin.|டெலிவரி இடத்தை உறுதிசெய்யுங்கள்.|अपने डिलीवरी पिन की पुष्टि करें।
Delivery pin confirmed.|டெலிவரி இடம் உறுதிசெய்யப்பட்டது.|डिलीवरी पिन की पुष्टि हो गई।
Move the marker or tap the map, then confirm your pin.|குறியை நகர்த்தவும் அல்லது வரைபடத்தைத் தட்டவும். பின்னர் இடத்தை உறுதிசெய்யுங்கள்.|पिन खिसकाएँ या नक्शे पर टैप करें, फिर पिन की पुष्टि करें।
House / flat number|வீடு / அடுக்குமாடி எண்|मकान / फ्लैट नंबर
Street|தெரு|सड़क
Area|பகுதி|इलाका
Landmark (optional)|அடையாள இடம் (விருப்பம்)|पास का पहचान स्थल (वैकल्पिक)
City|நகரம்|शहर
PIN code|அஞ்சல் குறியீடு|पिन कोड
Map unavailable. Enter your address manually.|வரைபடம் கிடைக்கவில்லை. முகவரியை உள்ளிடுங்கள்.|नक्शा उपलब्ध नहीं है। पता खुद भरें।
Map tiles unavailable. Verify the coordinates or enter your address manually.|வரைபட விவரம் கிடைக்கவில்லை. ஆயங்களைச் சரிபார்க்கவும் அல்லது முகவரியை உள்ளிடவும்.|नक्शा लोड नहीं हुआ। निर्देशांक जाँचें या पता खुद भरें।
GPS is unavailable. Enter your address manually.|GPS கிடைக்கவில்லை. முகவரியை உள்ளிடுங்கள்.|GPS उपलब्ध नहीं है। पता खुद भरें।
Locating you…|உங்கள் இடத்தைத் தேடுகிறோம்…|आपकी लोकेशन मिल रही है…
Approximate location. Adjust the pin before confirming.|இது தோராயமான இடம். உறுதிசெய்யும் முன் குறியைச் சரிசெய்யுங்கள்.|यह अनुमानित लोकेशन है। पुष्टि से पहले पिन ठीक करें।
Location permission denied. Enter your address manually.|இடத்தைப் பெற அனுமதி கிடைக்கவில்லை. முகவரியை உள்ளிடுங்கள்.|लोकेशन की अनुमति नहीं मिली। पता खुद भरें।
Complete your delivery address.|டெலிவரி முகவரியை முழுவதுமாக உள்ளிடுங்கள்.|डिलीवरी का पूरा पता भरें।
Main ingredients|முக்கிய சேர்மானங்கள்|मुख्य सामग्री
Premium Sabjis|சிறப்பு சப்ஜிகள்|प्रीमियम सब्ज़ियाँ
Understanding Our Menu|உணவுப் பட்டியலைப் புரிந்துகொள்வோம்|हमारे व्यंजन समझें
What is Chapati?|சப்பாத்தி என்றால் என்ன?|चपाती क्या है?
What is Sabji?|சப்ஜி என்றால் என்ன?|सब्ज़ी क्या है?
What is Complimentary Sabji?|இலவச சப்ஜி என்றால் என்ன?|मुफ़्त सब्ज़ी क्या है?
What is Premium Sabji?|சிறப்பு சப்ஜி என்றால் என்ன?|प्रीमियम सब्ज़ी क्या है?
What is Dahi?|தஹி என்றால் என்ன?|दही क्या है?
What is Raita?|ராய்த்தா என்றால் என்ன?|रायता क्या है?
A soft wheat flatbread, also called roti.|கோதுமையால் செய்யப்படும் மென்மையான ரொட்டி.|गेहूँ की मुलायम रोटी को चपाती भी कहते हैं।
A cooked vegetable dish or curry eaten with roti. Our selection also includes lentils.|ரொட்டியுடன் சாப்பிடும் காய்கறிக் கறி அல்லது குழம்பு. எங்கள் பட்டியலில் பருப்பும் உள்ளது.|रोटी के साथ खाई जाने वाली सूखी या तरी वाली सब्ज़ी। हमारे विकल्पों में दाल भी है।
One regular sabji is included with your chapati order.|சப்பாத்தி ஆர்டருடன் ஒரு வழக்கமான சப்ஜி இலவசம்.|आपके चपाती ऑर्डर में एक सामान्य सब्ज़ी मुफ़्त है।
Matar Paneer and Mix Veg are priced separately.|மட்டர் பனீர் மற்றும் மிக்ஸ் வெஜ் தனிக் கட்டணத்தில் கிடைக்கும்.|मटर पनीर और मिक्स वेज के दाम अलग हैं।
Plain Indian curd made from milk.|பாலை உறையவைத்துச் செய்யப்படும் தயிர்.|दूध जमाकर बनाया गया सादा दही।
Curd mixed with traditional seasonings.|பாரம்பரிய மசாலா சேர்த்த தயிர்.|पारंपरिक मसालों के साथ मिलाया गया दही।
Know More|மேலும் அறிய|और जानें
Vegetarian|சைவம்|शाकाहारी
Illustrative photos|மாதிரிப் படங்கள்|सांकेतिक तस्वीरें
Photo unavailable|படம் கிடைக்கவில்லை|तस्वीर उपलब्ध नहीं है
Traditional preparation|பாரம்பரிய செய்முறை|पारंपरिक विधि
Region|பகுதி|क्षेत्र
North India|வட இந்தியா|उत्तर भारत
Rajasthan|ராஜஸ்தான்|राजस्थान
Across India|இந்தியா முழுவதும்|पूरे भारत में
Pairs with|இதனுடன் சாப்பிடலாம்|इसके साथ परोसें
Kitchen notes|சமையலறைக் குறிப்புகள்|रसोई से जानकारी
Contains wheat.|கோதுமை உள்ளது.|गेहूँ शामिल है।
Contains milk.|பால் உள்ளது.|दूध शामिल है।
Ask about ingredients and shared utensils if you have an allergy. Confirm spice level and serving size with the kitchen.|ஒவ்வாமை இருந்தால் சேர்மானங்கள், பகிரப்படும் பாத்திரங்கள் குறித்துக் கேளுங்கள். காரத்தின் அளவு, பரிமாறும் அளவை சமையலறையுடன் உறுதிசெய்யுங்கள்.|एलर्जी हो तो सामग्री और साझा बर्तनों के बारे में पूछें। तीखापन और परोस की मात्रा रसोई से पक्की करें।
Review your order|ஆர்டரைச் சரிபார்க்கவும்|अपना ऑर्डर जाँचें
Price|விலை|कीमत
Included or extra|இலவசம் அல்லது கூடுதல்|मुफ़्त या अतिरिक्त
Cart updated.|கூடை புதுப்பிக்கப்பட்டது.|कार्ट अपडेट हो गया।
Check this field.|இந்த விவரத்தைச் சரிபார்க்கவும்.|यह जानकारी जाँचें।
Minimum chapati order|குறைந்தபட்ச சப்பாத்தி எண்ணிக்கை|चपातियों का न्यूनतम ऑर्डर
Extra sabji|கூடுதல் சப்ஜி|अतिरिक्त सब्ज़ी
Additional sabjis (optional)|கூடுதல் சப்ஜிகள் (விருப்பம்)|अतिरिक्त सब्ज़ियाँ (वैकल्पिक)
Order on WhatsApp|வாட்ஸ்ஆப்பில் ஆர்டர் செய்யுங்கள்|WhatsApp पर ऑर्डर करें
Order notification queued for the kitchen.|சமையலறைக்கான ஆர்டர் அறிவிப்பு அனுப்ப வரிசையில் உள்ளது.|रसोई को ऑर्डर की सूचना भेजने के लिए दर्ज हो गई है।
Complimentary|இலவசம்|मुफ़्त
Choose one complimentary sabji|ஒரு இலவச சப்ஜியைத் தேர்ந்தெடுங்கள்|एक मुफ़्त सब्ज़ी चुनें
Dahi packet|தயிர் பாக்கெட்|दही का पैकेट
Raita|ராய்த்தா|रायता
Seasoned curd to serve alongside your chapatis.|சப்பாத்தியுடன் சுவைக்க மசாலா கலந்த தயிர்.|चपातियों के साथ परोसने के लिए मसालेदार दही।
per packet|ஒரு பாக்கெட்டுக்கு|प्रति पैकेट
Optional add-ons|விருப்பத் துணை உணவுகள்|वैकल्पिक अतिरिक्त व्यंजन
Each chapati includes your choice of lauki, aloo or gobi sabji.|ஒவ்வொரு சப்பாத்தியுடனும் சுரைக்காய், உருளைக்கிழங்கு அல்லது காலிஃபிளவர் சப்ஜியில் ஒன்று இலவசம்.|हर चपाती के साथ लौकी, आलू या गोभी में से एक सब्ज़ी मुफ़्त है।
WhatsApp will open with your order. Tap Send to message the kitchen.|உங்கள் ஆர்டருடன் வாட்ஸ்ஆப் திறக்கும். அனுப்பு என்பதைத் தொடுங்கள்.|आपके ऑर्डर के साथ WhatsApp खुलेगा। रसोई को संदेश भेजने के लिए भेजें दबाएँ।
Place Order|ஆர்டர் செய்யுங்கள்|ऑर्डर करें
Order ready to send|அனுப்பத் தயாரான ஆர்டர்|ऑर्डर भेजने के लिए तैयार है
Choose the kitchen’s contact in WhatsApp and tap Send to place this order.|வாட்ஸ்ஆப்பில் சமையலறையின் தொடர்பைத் தேர்ந்தெடுத்து ஆர்டரை அனுப்புங்கள்.|WhatsApp में रसोई का संपर्क चुनें और ऑर्डर भेजने के लिए भेजें दबाएँ।
Tap Send in WhatsApp to place this order with the kitchen.|ஆர்டரைச் சமையலறைக்கு அனுப்ப வாட்ஸ்ஆப்பில் அனுப்பு என்பதைத் தொடுங்கள்.|रसोई को ऑर्डर भेजने के लिए WhatsApp में भेजें दबाएँ।
Review your order, then send it to the kitchen on WhatsApp.|உங்கள் ஆர்டரைச் சரிபார்த்து வாட்ஸ்ஆப்பில் சமையலறைக்கு அனுப்புங்கள்.|अपना ऑर्डर जाँचें और फिर WhatsApp पर रसोई को भेजें।
Home|முகப்பு|होम
About Us|எங்களைப் பற்றி|हमारी कहानी
Food Menu|உணவுப் பட்டியல்|मेन्यू
Bulk Orders|மொத்த ஆர்டர்|सामूहिक ऑर्डर
Contact|தொடர்பு|संपर्क
Cart|கூடை|कार्ट
Checkout|முன்பதிவு விவரங்கள்|बुकिंग विवरण
Confirmation|கோரிக்கை விவரம்|अनुरोध की स्थिति
A Rajasthani kitchen in Tamil Nadu|தமிழ்நாட்டில் ஒரு ராஜஸ்தானி சமையலறை|तमिलनाडु में एक राजस्थानी रसोई
Homemade Goodness for|வீட்டுச் சுவையுடன்|हर अवसर के लिए
Every Occasion|ஒவ்வொரு விழாவும்|घर का स्वाद
Hand-rolled chapatis and homestyle sabjis for gatherings of up to 50.|50 பேர் வரையிலான விழாக்களுக்கு கையால் திரட்டிய சப்பாத்திகளும் வீட்டுச் சுவை சப்ஜிகளும்.|50 मेहमानों तक के लिए हाथ से बेली चपातियाँ और घर जैसी सब्ज़ियाँ।
Plan an Order|ஆர்டரைத் திட்டமிடுங்கள்|ऑर्डर बनाएँ
Explore Menu|உணவுகளைப் பாருங்கள்|मेन्यू देखें
From Our Kitchen|எங்கள் சமையலறையிலிருந்து|हमारी रसोई से
View full menu|முழுப் பட்டியல்|पूरा मेन्यू देखें
Fresh Chapatis|சப்பாத்தி|ताज़ी चपातियाँ
Lauki Sabji|சுரைக்காய் சப்ஜி|लौकी की सब्ज़ी
Aloo Sabji|உருளைக்கிழங்கு சப்ஜி|आलू की सब्ज़ी
Gobi Sabji|காலிஃபிளவர் சப்ஜி|गोभी की सब्ज़ी
Dahi|தயிர்|दही
Soft whole-wheat flatbreads, rolled by hand.|கையால் திரட்டிய மென்மையான கோதுமைச் சப்பாத்தி.|हाथ से बेली हुई नरम गेहूँ की चपातियाँ।
Tender bottle gourd cooked with gentle spices.|மிதமான மசாலாவில் வெந்த சுரைக்காய்.|हल्के मसालों में पकी मुलायम लौकी।
Golden potatoes tossed with warming spices.|மணமிக்க மசாலாவில் பொன்னிற உருளைக்கிழங்கு.|सुगंधित मसालों में पके सुनहरे आलू।
Cauliflower florets with a homestyle masala.|வீட்டுச் சுவை மசாலாவில் காலிஃபிளவர்.|घरेलू मसाले में पकी फूलगोभी।
A cooling side of plain curd.|கூடவே குளிர்ச்சியான தயிர்.|साथ में सादा ठंडा दही।
Order Now|ஆர்டர் செய்யுங்கள்|ऑर्डर करें
Our family story|எங்கள் குடும்பக் கதை|हमारे परिवार की कहानी
It started at our chai shop.|எங்கள் தேநீர்க் கடையில் தொடங்கிய கதை.|शुरुआत हमारी चाय की दुकान से हुई।
When our family from Rajasthan made Tamil Nadu home, our chapatis came with us. At our chai shop, customers began ordering them with sabji for their own gatherings. Those orders grew into Sharmaji Foods.|ராஜஸ்தானிலிருந்து தமிழ்நாட்டிற்கு வந்தபோது எங்கள் சப்பாத்தி செய்முறையையும் கொண்டு வந்தோம். எங்கள் தேநீர்க் கடை வாடிக்கையாளர்கள் தங்கள் விழாக்களுக்குச் சப்பாத்தியும் சப்ஜியும் கேட்கத் தொடங்கினர். அவ்வாறே ஷர்மாஜி ஃபுட்ஸ் உருவானது.|जब हमारा राजस्थानी परिवार तमिलनाडु में बसा, तो अपनी रसोई का स्वाद भी साथ लाया। चाय की दुकान पर लोग अपनी दावतों के लिए चपाती और सब्ज़ी मँगाने लगे। उन्हीं ऑर्डरों से शर्मा जी फूड्स की शुरुआत हुई।
Meet the family|எங்களை அறியுங்கள்|हमारी कहानी पढ़ें
Gather around our table.|எங்கள் உணவுடன் ஒன்று கூடுங்கள்.|हमारी थाली, आपकी महफ़िल।
Choose chapatis, pick the sabjis and add dahi for your guests.|உங்கள் விருந்தினர்களுக்குச் சப்பாத்தி, சப்ஜி மற்றும் தயிரைத் தேர்வு செய்யுங்கள்.|अपने मेहमानों के लिए चपातियाँ, सब्ज़ियाँ और दही चुनें।
Our Food Menu|எங்கள் உணவுப் பட்டியல்|हमारा मेन्यू
All dishes|அனைத்து உணவுகளும்|सभी व्यंजन
Chapatis|சப்பாத்திகள்|चपातियाँ
Sabjis|சப்ஜிகள்|सब्ज़ियाँ
Sides|துணை உணவுகள்|साथ में
Select dish|உணவைத் தேர்வு செய்|व्यंजन चुनें
per chapati|ஒரு சப்பாத்திக்கு|प्रति चपाती
per portion|ஒரு பரிமாறலுக்கு|प्रति परोस
Sample pricing. The kitchen will confirm the final quote.|மாதிரி விலைகள். இறுதி விலையைச் சமையலறை உறுதி செய்யும்.|ये नमूना कीमतें हैं। अंतिम राशि रसोई से तय होगी।
Plan your gathering|உங்கள் விழாவைத் திட்டமிடுங்கள்|अपनी दावत की योजना बनाएँ
Build your menu|உங்கள் உணவைத் தேர்வு செய்யுங்கள்|अपना मेन्यू बनाएँ
Guests|விருந்தினர்கள்|मेहमान
Chapati quantity|சப்பாத்தி எண்ணிக்கை|चपातियों की संख्या
Sabji portions|சப்ஜி அளவுகள்|सब्ज़ी के परोस
Add dahi|தயிர் சேர்க்கவும்|दही जोड़ें
Your estimate|மதிப்பீடு|अनुमानित राशि
Food subtotal|உணவுத் தொகை|भोजन का उप-योग
Delivery|டெலிவரி|डिलीवरी
Pickup|நேரில் பெறுதல்|पिकअप
Total|மொத்தம்|कुल
Add to cart|கூடையில் சேர்|कार्ट में जोड़ें
Update cart|கூடையைப் புதுப்பி|कार्ट अपडेट करें
One event per cart. You can adjust every quantity.|ஒரு கூடைக்கு ஒரு விழா. ஒவ்வொரு உணவின் அளவையும் மாற்றலாம்.|एक कार्ट में एक आयोजन रखें। हर व्यंजन की मात्रा बदल सकते हैं।
Choose at least one food item.|குறைந்தது ஒரு உணவையாவது தேர்வு செய்யுங்கள்.|कम से कम एक व्यंजन चुनें।
Your cart|உங்கள் கூடை|आपका कार्ट
Your cart is empty.|உங்கள் கூடை காலியாக உள்ளது.|आपका कार्ट खाली है।
Edit menu|உணவை மாற்று|मेन्यू बदलें
Remove order|ஆர்டரை நீக்கு|ऑर्डर हटाएँ
Continue to checkout|விவரங்களை நிரப்புங்கள்|बुकिंग विवरण भरें
Your gathering|உங்கள் விழா|आपका आयोजन
Delivery fee is added at checkout.|டெலிவரிக் கட்டணம் அடுத்த கட்டத்தில் சேர்க்கப்படும்.|डिलीवरी शुल्क अगले चरण में जुड़ता है।
Order details|ஆர்டர் விவரங்கள்|ऑर्डर विवरण
Your name|உங்கள் பெயர்|आपका नाम
Mobile number|கைபேசி எண்|मोबाइल नंबर
Occasion|நிகழ்ச்சி|अवसर
Birthday party|பிறந்தநாள் விழா|जन्मदिन
Annual day|ஆண்டு விழா|वार्षिकोत्सव
Family gathering|குடும்ப விழா|पारिवारिक समारोह
Office meeting|அலுவலகக் கூட்டம்|ऑफ़िस मीटिंग
Religious function|ஆன்மிக நிகழ்வு|धार्मिक कार्यक्रम
Other event|பிற நிகழ்ச்சி|अन्य आयोजन
Event date|நிகழ்ச்சித் தேதி|आयोजन की तारीख
Required time (IST)|தேவையான நேரம் (IST)|समय (IST)
Receive your order|உணவைப் பெறும் முறை|ऑर्डर कैसे लेंगे
Service area|சேவைப் பகுதி|सेवा क्षेत्र
Delivery address|டெலிவரி முகவரி|डिलीवरी का पता
Special instructions (optional)|சிறப்புக் குறிப்புகள் (விருப்பம்)|विशेष निर्देश (वैकल्पिक)
Send booking request|முன்பதிவுக் கோரிக்கையை அனுப்பு|बुकिंग अनुरोध भेजें
Sending…|அனுப்பப்படுகிறது…|भेज रहे हैं…
The kitchen will confirm availability and the final amount with you.|கிடைக்கும் நேரத்தையும் இறுதித் தொகையையும் சமையலறை உங்களிடம் உறுதி செய்யும்.|रसोई आपसे उपलब्धता और अंतिम राशि की पुष्टि करेगी।
Choose a later event time.|பிந்தைய தேதி அல்லது நேரத்தைத் தேர்வு செய்யுங்கள்.|आगे की तारीख या समय चुनें।
We could not save your request. Your cart is still here. Please retry.|கோரிக்கையைச் சேமிக்க இயலவில்லை. உங்கள் கூடை உள்ளது. மீண்டும் முயலுங்கள்.|अनुरोध सहेजा नहीं जा सका। आपका कार्ट सुरक्षित है। फिर कोशिश करें।
Booking request received|முன்பதிவுக் கோரிக்கை பெறப்பட்டது|बुकिंग अनुरोध प्राप्त हुआ
Reference|கோரிக்கை எண்|संदर्भ
Share on WhatsApp|வாட்ஸ்ஆப்பில் அனுப்புங்கள்|WhatsApp पर भेजें
Copy order summary|ஆர்டர் விவரத்தை நகலெடு|ऑर्डर विवरण कॉपी करें
Copied|நகலெடுக்கப்பட்டது|कॉपी हो गया
Order summary|ஆர்டர் சுருக்கம்|ऑर्डर सारांश
No recent booking on this device.|இந்தச் சாதனத்தில் அண்மைய முன்பதிவு இல்லை.|इस डिवाइस पर कोई हाल की बुकिंग नहीं है।
Our kitchen|எங்கள் சமையலறை|हमारी रसोई
Food & hygiene|உணவும் சுகாதாரமும்|भोजन और स्वच्छता
Our chapatis contain wheat and our dahi contains milk. Tell us about allergies when you book so the family can discuss ingredients, shared equipment and packing before confirming.|சப்பாத்தியில் கோதுமையும் தயிரில் பாலும் உள்ளன. ஒவ்வாமை இருந்தால் முன்பதிவின்போது குறிப்பிடுங்கள். பொருட்கள், பகிரப்பட்ட பாத்திரங்கள் மற்றும் பேக்கிங் பற்றிப் பேசலாம்.|चपाती में गेहूँ और दही में दूध होता है। बुकिंग के समय एलर्जी बताएँ ताकि सामग्री, साझा बर्तन और पैकिंग पर पहले बात हो सके।
Customer reviews|வாடிக்கையாளர் கருத்துகள்|ग्राहकों की राय
Customer reviews will appear here as families share their experiences.|குடும்பங்கள் தங்கள் அனுபவங்களைப் பகிரும்போது அவை இங்கே தோன்றும்.|परिवार अपने अनुभव साझा करेंगे तो उनकी राय यहाँ दिखेगी।
Contact our kitchen|எங்கள் சமையலறையைத் தொடர்பு கொள்ளுங்கள்|हमसे संपर्क करें
Planning a gathering? Send your details with a booking request so our family can follow up.|விழாவைத் திட்டமிடுகிறீர்களா? உங்கள் விவரங்களுடன் கோரிக்கையை அனுப்புங்கள். எங்கள் குடும்பம் தொடர்பு கொள்ளும்.|आयोजन की तैयारी है? बुकिंग अनुरोध में विवरण भेजें ताकि हमारा परिवार आपसे संपर्क कर सके।
Call the kitchen|கைபேசியில் அழைக்க|फ़ोन करें
Email the kitchen|மின்னஞ்சல் அனுப்ப|ईमेल भेजें
Service locations|சேவைப் பகுதிகள்|सेवा क्षेत्र
Tamil Nadu|தமிழ்நாடு|तमिलनाडु
Delivery coverage and pickup details are confirmed for each booking.|ஒவ்வொரு முன்பதிவிற்கும் டெலிவரி பகுதியும் நேரில் பெறும் விவரங்களும் உறுதி செய்யப்படும்.|हर बुकिंग के लिए डिलीवरी क्षेत्र और पिकअप का पता तय किया जाएगा।
Page not found|பக்கம் கிடைக்கவில்லை|पृष्ठ नहीं मिला
Back to home|முகப்புக்குச் செல்|होम पर लौटें
Contact Us|தொடர்பு கொள்ளுங்கள்|संपर्क करें
Your request is saved. Send the prepared message in WhatsApp to share it with the kitchen.|கோரிக்கை சேமிக்கப்பட்டது. அதைச் சமையலறையுடன் பகிர வாட்ஸ்ஆப் செய்தியை அனுப்புங்கள்.|अनुरोध सहेजा गया। रसोई से साझा करने के लिए WhatsApp में तैयार संदेश भेजें।
Pickup address will be confirmed with your booking.|நேரில் பெறும் முகவரி முன்பதிவுடன் உறுதி செய்யப்படும்.|पिकअप का पता बुकिंग के साथ तय होगा।
Delivery area will be checked before the booking is confirmed.|முன்பதிவுக்கு முன் டெலிவரி பகுதி சரிபார்க்கப்படும்.|बुकिंग तय करने से पहले डिलीवरी क्षेत्र जाँचा जाएगा।
Orders for 1–50 guests|1–50 பேருக்கான ஆர்டர்கள்|1–50 मेहमानों के लिए
Menu|பட்டியல்|मेन्यू
Language|மொழி|भाषा
Your order|உங்கள் ஆர்டர்|आपका ऑर्डर
Please check the form and try again.|விவரங்களைச் சரிபார்த்து மீண்டும் முயலுங்கள்.|विवरण जाँचकर फिर कोशिश करें।
Too many requests. Please try again later.|அதிக கோரிக்கைகள். சிறிது நேரம் கழித்து முயலுங்கள்.|कई अनुरोध आ चुके हैं। कुछ देर बाद कोशिश करें।
Skip to content|உள்ளடக்கத்துக்குச் செல்ல|मुख्य सामग्री पर जाएँ`;
const dictionary = Object.fromEntries(rows.split('\n').map(row => { const [en,ta,hi]=row.split('|'); return [en,{en,ta,hi}]; }));
for (const product of Object.values(products)) {
 for (const [en,ta,hi] of [product.name,product.plain,product.description,product.ingredients]) dictionary[en]={en,ta,hi};
}
const translate = (lang,key) => dictionary[key]?.[lang] || key;

const dishes=Object.entries(products).map(([id,p])=>[id,p.name[0],p.description[0],p.group]);
const premiumIds=dishes.filter(d=>d[3]==='Premium Sabjis').map(d=>d[0]);
const occasions=['Birthday party','Annual day','Family gathering','Office meeting','Religious function','Other event'];
const freshPlan=(category='chapati')=>({category,guests:1,extraSabjis:[],items:{...Object.fromEntries(dishes.map(([id])=>[id,0])),...(category==='parathas'?{'saadha-paratha':5}:{[category]:shop.minChapatis,aloo:shop.minChapatis})}});
const amount=plan=>dishes.reduce((sum,[id])=>sum+(plan.items[id]||0)*shop.prices[id],0)+(plan.extraSabjis||[]).length*shop.extraSabjiPrice;
const rupees=n=>'₹'+new Intl.NumberFormat('en-IN').format(n);
const sabjiIds=dishes.filter(d=>d[3]==='Sabjis').map(d=>d[0]);
const quantityIds=dishes.filter(d=>d[3]!=='Sabjis').map(d=>d[0]);
const breadCount=items=>items.chapati+(items['ghee-chapati']||0);
function chooseSabji(items,id){
 for(const key of sabjiIds)items[key]=key===id?breadCount(items):0;
}
const categories={'chapati':'Normal Chapati','ghee-chapati':'Ghee Chapati',parathas:'Parathas'};
const parathaIds=dishes.filter(d=>d[3]==='Parathas').map(d=>d[0]);
const parathaCount=p=>parathaIds.reduce((n,id)=>n+p.items[id],0);
function selectVariety(p,id){
 if(!parathaIds.includes(id))return;
 const quantity=Math.max(5,parathaCount(p));
 for(const key of parathaIds)p.items[key]=key===id?quantity:0;
}
const chutneyIncluded=p=>p.category==='parathas'&&parathaCount(p)>=5&&parathaIds.filter(id=>p.items[id]>0).length===1;
const available=id=>Number.isFinite(shop.prices[id])&&shop.prices[id]>=0;
function validPlan(p){
 if(!p?.items||!Object.hasOwn(categories,p.category)||!Number.isInteger(p.guests)||p.guests<1||p.guests>shop.maxGuests)return false;
 const items=p.items;
 if(!Object.keys(items).every(id=>Object.hasOwn(products,id)))return false;
 if(!dishes.every(([id])=>Number.isInteger(items[id])&&items[id]>=0&&items[id]<=500&&(!items[id]||available(id))))return false;
 const extras=p.extraSabjis??[];
 if(!Array.isArray(extras)||new Set(extras).size!==extras.length||!extras.every(id=>sabjiIds.includes(id)&&items[id]===0))return false;
 if(p.category==='parathas')return breadCount(items)===0&&chutneyIncluded(p)&&sabjiIds.every(id=>!items[id]);
 return parathaCount(p)===0&&items[p.category]>=shop.minChapatis&&breadCount(items)===items[p.category]
  &&sabjiIds.filter(id=>items[id]>0).length===1&&sabjiIds.some(id=>items[id]===items[p.category]);
}
function restoreCart(p){
 if(validPlan(p))return p;
 if(!p?.items)return null;
 const items=Object.fromEntries(dishes.map(([id])=>[id,available(id)?p.items[id]??0:0]));
 let extras=Array.isArray(p.extraSabjis)?p.extraSabjis.filter(id=>sabjiIds.includes(id)):[];
 if(!Object.hasOwn(p.items,'ghee-chapati')){
  for(const [id,product] of Object.entries(products))if(product.group==='Paid Sabjis')items[id]=p.extraSabjis?.includes(id)?1:0;
 }
 if(breadCount(items)>0&&!sabjiIds.some(id=>items[id]>0)){
  const included=extras.shift()||'aloo';chooseSabji(items,included);
 }
 const category=p.category||(items['ghee-chapati']?'ghee-chapati':parathaCount({items})&&!items.chapati?'parathas':'chapati');
 const cart={category,guests:p.guests,items,extraSabjis:extras};
 return validPlan(cart)?cart:null;
}
const whatsappOrderUrl=(o,t)=>'https://wa.me/'+shop.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(summary(o,t));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const indianDate=(time=Date.now())=>new Date(time+19800000).toISOString().slice(0,10);
const eveningSlots=Array.from({length:11},(_,i)=>String(18+Math.floor(i/2))+':'+(i%2?'30':'00'));
const tomorrowIST=(now=Date.now())=>indianDate(now+86400000);
function validPin(pin){
 return pin && Number.isFinite(pin.lat)&&Math.abs(pin.lat)<=90&&Number.isFinite(pin.lng)&&Math.abs(pin.lng)<=180;
}
const addressKeys=['house','street','locality','landmark','city','postal'];
const requiredAddressKeys=addressKeys.filter(key=>key!=='landmark');
function validDelivery(data){
 if(!data||!['manual','gps'].includes(data.locationMode))return false;
 if(!addressKeys.every(k=>typeof data[k]==='string'&&data[k].length<=100))return false;
 if(data.postal&&!/^[1-9][0-9]{5}$/.test(data.postal))return false;
 return data.locationMode==='gps'?validPin(data.pin):requiredAddressKeys.every(k=>data[k].trim());
}
const formatAddress=data=>addressKeys.map(k=>data[k]?.trim()).filter(Boolean).join(', ');
const mapsLink=pin=>'https://www.google.com/maps/search/?api=1&query='+pin.lat+','+pin.lng;
function futureEvent(date,time,now=Date.now()){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return false;
 const stamp=Date.parse(date+'T'+time+':00+05:30');
 return date>=tomorrowIST(now)&&eveningSlots.includes(time)&&Number.isFinite(stamp)&&indianDate(stamp)===date&&stamp>=now+shop.leadHours*3600000;
}
const orderTotal=o=>amount(o.plan)+(o.method==='Delivery'?shop.deliveryCharge:0);
function summary(o,t=k=>k){
 const fields=[[t('Reference'),o.id],[t('Food category'),t(categories[o.plan.category])],[t('Your name'),o.name],[t('Mobile number'),o.phone],[t('Guests'),o.plan.guests],[t('Occasion'),t(o.occasion)],[t('Event date'),o.date],[t('Required time (IST)'),o.time],[t('Receive your order'),t(o.method)]];
 if(o.method==='Delivery'&&(o.address||o.area))fields.push([t('Delivery address'),[o.address,o.area].filter(Boolean).join(', ')]);
 if(o.method==='Delivery'&&validPin(o.pin))fields.push([t('Delivery pin'),mapsLink(o.pin)]);
 const lines=dishes.filter(([id])=>o.plan.items[id]>0).map(([id,name])=>(o.prices||shop.prices)[id]===0?t(name)+' — '+t('Complimentary'):t(name)+' × '+o.plan.items[id]+' — '+rupees(o.plan.items[id]*(o.prices||shop.prices)[id])+' ('+rupees((o.prices||shop.prices)[id])+' × '+o.plan.items[id]+')');
 if(chutneyIncluded(o.plan))lines.push(t('Tomato chutney')+' × 1 — ₹0 · '+t('Complimentary'));
 for(const id of o.plan.extraSabjis||[]){
  const name=dishes.find(d=>d[0]===id)[1];
  lines.push(t('Extra sabji')+' · '+t(name)+' — '+rupees(o.extraSabjiPrice??shop.extraSabjiPrice));
 }
 return [shop.name+' · '+t('Your order'),...fields.map(([k,v])=>k+': '+v),'',...lines,t('Food subtotal')+': '+rupees((o.total??orderTotal(o))-(o.fee??0)),t('Delivery')+': '+rupees(o.fee??0),t('Total')+': '+rupees(o.total??orderTotal(o)),o.notes?'\n'+t('Special instructions (optional)')+': '+o.notes:'',shop.samplePrices?t('Sample pricing. The kitchen will confirm the final quote.'):''].filter(Boolean).join('\n');
}

const routes={'/':'Home','/about':'About Us','/menu':'Food Menu','/bulk-orders':'Bulk Orders','/cart':'Cart','/checkout':'Checkout','/contact':'Contact Us','/404':'Page not found'};
const icons={
 pin:'<rect x="5.8" y="7.5" width="12.4" height="9" rx="2"/><path d="M5.8 10.5H2a1.5 1.5 0 0 0 0 3h3.8m12.4-3H22a1.5 1.5 0 0 1 0 3h-3.8M9 10h5"/>',
 bag:'<path d="M5 7.5h14l1 13H4l1-13Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 leaf:'<path d="M5 17c-5-10 8-14 16-13-1 9-6 20-16 13Zm0 0L16 8"/>',
 people:'<circle cx="9" cy="8" r="3"/><path d="M2 21v-3c0-7 14-7 14 0v3m0-15c5 0 5 6 0 6m2 2q4 0 4 6"/>'
};
const icon=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const bloom='<span aria-hidden="true" class="bloom">❧</span>';
const logo=`<a href="/" class="brand" aria-label="Sharmaji Foods">${icon('pin')}<span>Sharmaji Foods</span></a>`;
const btn=(url,label,cls='primary')=>`<a class="btn ${cls}" href="${url}">${label}</a>`;
const note=t=>shop.samplePrices?`<p class="note">${t('Sample pricing. The kitchen will confirm the final quote.')}</p>`:'';
const guideEntries=[
 ['What is Chapati?','A soft wheat flatbread, also called roti.'],
 ['What is Sabji?','A cooked vegetable dish or curry eaten with roti. Our selection also includes lentils.'],
 ['What is Complimentary Sabji?','One regular sabji is included with your chapati order.'],
 ['What is Premium Sabji?','Matar Paneer and Mix Veg are priced separately.'],
 ['What is Dahi?','Plain Indian curd made from milk.'],
 ['What is Raita?','Curd mixed with traditional seasonings.']
];
const guide=t=>`<section class="panel food-guide"><h2>${t('Understanding Our Menu')}</h2><dl>${guideEntries.map(([q,a])=>`<div><dt>${t(q)}</dt><dd>${t(a)}</dd></div>`).join('')}</dl></section>`;
function priceLabel(id,t){
 if(!available(id))return t('Unavailable until priced');
 if(sabjiIds.includes(id))return t('Complimentary')+' · '+t('Extra sabji')+' '+rupees(shop.extraSabjiPrice);
 return rupees(shop.prices[id])+' / '+t(products[id].group==='Chapatis'?'per chapati':products[id].group==='Parathas'?'per piece':'per portion');
}
function moreInfo(id,t){
 const p=products[id];
 const pair=products[p.pair];
 return `<details class="dish-details"><summary>${t('Know More')}</summary><p><b>${t('Main ingredients')}</b><br>${t(p.ingredients[0])}</p><p><b>${t('Traditional preparation')}</b><br>${t(p.description[0])}</p><p>${t('Region')} · ${t(p.region)}<br>${t('Pairs with')} · ${t(pair.name[0])}<br>${t(p.group)} · ${priceLabel(id,t)}</p><p><b>${t('Kitchen notes')}</b><br>${p.allergen?t(p.allergen)+' ':''}${t('Ask about ingredients and shared utensils if you have an allergy. Confirm spice level and serving size with the kitchen.')}</p></details>`;
}
function foodImage(id,t){
 const p=products[id];
 return `<img src="/images/${id}.webp" alt="${t(p.plain[0])}" loading="lazy" decoding="async">`;
}
function card([id,title,desc,group],t){
 return `<article class="dish" data-group="${group}"><div class="dish-image">${foodImage(id,t)}</div><div class="dish-info"><div><small class="veg">● ${t('Vegetarian')}</small><h3>${t(title)}</h3><b>${t(products[id].plain[0])}</b><p>${t(desc)}</p><small>${priceLabel(id,t)}</small>${moreInfo(id,t)}${available(id)?`<a class="under" ${id==='bujji'?'data-side-add':''} href="/bulk-orders?dish=${id}">${t(id==='bujji'?'Add to cart':'Select dish')} +</a>`:`<button class="chip" disabled>${t('Add to cart')}</button>`}</div></div></article>`;
}
function collection(t){
 return ['Chapatis','Parathas','Sabjis','Paid Sabjis','Premium Sabjis','Sides'].map(group=>`<section class="menu-group" data-group="${group}"><h2>${t(group)}</h2><div class="cards menu-cards">${dishes.filter(d=>d[3]===group).map(d=>card(d,t)).join('')}</div></section>`).join('');
}
const story='When our family from Rajasthan made Tamil Nadu home, our chapatis came with us. At our chai shop, customers began ordering them with sabji for their own gatherings. Those orders grew into Sharmaji Foods.';
function home(t){
 return `<section class="hero"><div class="hero-copy"><p class="eyebrow"><i></i>${t('A Rajasthani kitchen in Tamil Nadu')}</p><h1>${t('Homemade Goodness for')} <em>${t('Every Occasion')}</em></h1><p class="hero-text">${t('Hand-rolled chapatis and homestyle sabjis for gatherings of up to 50.')}</p><div class="actions">${btn('/bulk-orders',t('Plan an Order'))}<a class="under" href="/menu">${t('Explore Menu')}</a></div></div><div class="hero-image"><img fetchpriority="high" src="/images/hero.webp" alt="${t('Fresh Chapatis')} · ${t('Sabjis')} · ${t('Dahi')}"></div></section>
 <section class="wrap feature"><div class="ornament">${bloom}</div><div class="section-title"><h2>${t('From Our Kitchen')}</h2><a class="under" href="/menu">${t('View full menu')}</a></div><p class="note">${t('Illustrative photos')}</p>${collection(t)}</section>
 <section class="story-band"><div class="wrap story-inner"><span class="seal">${icon('pin')}</span><div><p class="eyebrow">${t('Our family story')}</p><h2>${t('It started at our chai shop.')}</h2><p>${t(story)}</p></div>${btn('/about',t('Meet the family'),'light')}</div></section>`;
}
function about(t,lang){
 return `<div class="wrap page"><p class="eyebrow">${t('Our family story')}</p><div class="split"><div><h1>${t('It started at our chai shop.')}</h1><p class="lead">${t(story)}</p>${btn('/menu',t('Explore Menu'))}</div><img class="story-photo" src="/images/hero.webp" alt="${t('Fresh Chapatis')}"></div><div class="info-grid"><section class="panel"><h2>${t('Food & hygiene')}</h2><p>${t('Our chapatis contain wheat and our dahi contains milk. Tell us about allergies when you book so the family can discuss ingredients, shared equipment and packing before confirming.')}</p></section><section class="panel"><h2>${t('Customer reviews')}</h2>${shop.reviews.length?shop.reviews.map(r=>`<blockquote>${esc(r[lang]||r.en)}<footer>${esc(r.name)}</footer></blockquote>`).join(''):`<p>${t('Customer reviews will appear here as families share their experiences.')}</p>`}</section></div></div>`;
}
function menu(t){return `<div class="wrap page"><p class="eyebrow">${t('Our kitchen')}</p><h1>${t('Our Food Menu')}</h1><p class="lead">${t('One regular sabji is included with your chapati order.')} ${t('Minimum chapati order')} · ${shop.minChapatis}. ${t('Extra sabji')} · ${rupees(shop.extraSabjiPrice)}.</p><div class="filters">${['All dishes','Chapatis','Parathas','Sabjis','Paid Sabjis','Premium Sabjis','Sides'].map((s,i)=>`<button class="chip" aria-pressed="${!i}" data-filter="${s}">${t(s)}</button>`).join('')}</div><p class="note">${t('Illustrative photos')}</p>${collection(t)}${guide(t)}${note(t)}</div>`}
function estimate(plan,t,fee=null){
 return `<div class="line-items"><div><span>${t('Food category')}</span><b>${t(categories[plan.category])}</b></div>${chutneyIncluded(plan)?`<div><span>${t('Tomato chutney')} × 1</span><b>₹0 · ${t('Complimentary')}</b></div>`:''}<div><span>${t('Guests')}</span><b>${plan.guests}</b></div>${dishes.filter(([id])=>plan.items[id]).map(([id,n])=>`<div><span>${premiumIds.includes(id)?t('Premium Sabjis')+' · '+t(n):t(n)}${sabjiIds.includes(id)?'':' · '+rupees(shop.prices[id])+' × '+plan.items[id]}</span><b>${sabjiIds.includes(id)?t('Complimentary'):rupees(plan.items[id]*shop.prices[id])}</b></div>`).join('')}${(plan.extraSabjis||[]).map(id=>`<div><span>${t('Extra sabji')} · ${t(dishes.find(d=>d[0]===id)[1])}</span><b>${rupees(shop.extraSabjiPrice)}</b></div>`).join('')}</div>${fee===null?'':`<div class="row"><span>${t('Food subtotal')}</span><b>${rupees(amount(plan))}</b></div><div class="row"><span>${t('Delivery')}</span><b>${rupees(fee)}</b></div>`}<div class="row total"><span>${t(fee===null?'Food subtotal':'Total')}</span><strong>${rupees(amount(plan)+(fee||0))}</strong></div>`;
}
function counter(key,value,label,max,min=0){return `<div class="counter"><button type="button" data-step="-1" ${value<=min?'disabled':''} aria-label="− ${label}">−</button><input type="number" inputmode="numeric" aria-label="${label}" name="${key}" min="${min}" max="${max}" required value="${value}"><button type="button" data-step="1" aria-label="+ ${label}">+</button></div>`}
function extraOptions(plan,t){
 return sabjiIds.map(id=>{
  const included=plan.items[id]>0;
  const selected=(plan.extraSabjis||[]).includes(id);
  const name=t(dishes.find(d=>d[0]===id)[1]);
  return `<label class="sabji-option" ${included?'hidden':''}><input name="extraSabji" type="checkbox" value="${id}" ${included?'disabled':''} ${selected?'checked':''}><span>${name} · ${rupees(shop.extraSabjiPrice)}</span></label>`;
 }).join('');
}
function progressText(p,t){
 const n=parathaCount(p);
 return n+' / 5 '+t('Parathas')+' '+t('selected')+' · '+(n<5?t('Add')+' '+(5-n)+' '+t('more to continue'):t('Minimum met'));
}
function bulk(t,s){
 const p=s.plan||freshPlan();
 const variety=parathaIds.find(id=>p.items[id]>0)||'saadha-paratha';
 const quantityRow=(id,label,unit,min=0)=>`<div class="choice">${foodImage(id,t)}<div><b>${t(label)}</b><small>${rupees(shop.prices[id])} / ${t(unit)}</small></div>${counter(id,p.items[id],t(label),500,min)}</div>${moreInfo(id,t)}`;
 const options=sabjiIds.map(id=>{
  const name=t(dishes.find(d=>d[0]===id)[1]);
  return `<label class="sabji-option"><input required type="radio" name="sabji" value="${id}" ${p.items[id]>0?'checked':''}>${foodImage(id,t)}<span>${name}</span></label>${moreInfo(id,t)}`;
 }).join('');
 return `<div class="wrap page"><p class="eyebrow">${t('Orders for 1–50 guests')}</p><h1>${t('Plan your gathering')}</h1><p class="lead">${t('Illustrative photos')}.</p><form id="planner" class="columns"><section class="panel"><h2>${t('Build your menu')}</h2><div class="choice guest">${icon('people')}<b>${t('Guests')}</b>${counter('guests',p.guests,t('Guests'),shop.maxGuests,1)}</div><fieldset class="category-set"><legend>${t('Food category')}</legend><div class="category-grid">${Object.entries(categories).map(([id,name])=>`<label class="category-card"><input type="radio" name="category" value="${id}" ${p.category===id?'checked':''}>${foodImage(id==='parathas'?'aloo-paratha':id,t)}<b>${t(name)}</b><small>${t('Minimum')} ${id==='parathas'?5:15} ${t('pieces')}</small><small>${id==='parathas'?t('Complimentary')+' · '+t('Tomato chutney'):t('Choose one complimentary sabji')}</small></label>`).join('')}</div></fieldset><div class="choices">${p.category==='parathas'?`<label>${t('Choose one paratha variety (minimum 5 pieces)')}<select name="variety">${parathaIds.map(id=>`<option value="${id}" ${id===variety?'selected':''}>${t(products[id].name[0])} · ${rupees(shop.prices[id])}</option>`).join('')}</select></label>${quantityRow(variety,products[variety].name[0],'per piece',5)}<div class="progress-box" aria-live="polite"><progress id="portion-meter" max="5" value="${parathaCount(p)}"></progress><span id="portion-progress">${progressText(p,t)}</span></div><div class="choice"><img src="/images/chutney.webp" alt="${t('Tomato chutney')}"><b>${t('Tomato chutney')}</b><span>₹0 · ${t('Complimentary')}</span></div>`:`${quantityRow(p.category,products[p.category].name[0],'per chapati',shop.minChapatis)}<fieldset class="sabji-set"><legend>${t('Choose one complimentary sabji')}</legend>${options}</fieldset>`}<fieldset class="sabji-set"><legend>${t('Additional sabjis (optional)')}</legend>${extraOptions(p,t)}</fieldset><h3 class="group-title">${t('Paid Sabjis')}</h3>${dishes.filter(d=>d[3]==='Paid Sabjis').map(([id,name])=>quantityRow(id,name,'per portion')).join('')}<h3 class="group-title">${t('Premium Sabjis')}</h3>${premiumIds.map(id=>quantityRow(id,products[id].name[0],'per portion')).join('')}<h3 class="group-title">${t('Sides')}</h3>${quantityRow('dahi','Dahi','per portion')}${quantityRow('raita','Rajasthani Raita','per portion')}${available('bujji')?quantityRow('bujji','Rajasthani Bujji','per portion'):`<div class="choice">${foodImage('bujji',t)}<b>${t('Rajasthani Bujji')}</b><small>${t('Unavailable until priced')}</small></div>`}</div></section><aside class="panel summary"><h2>${t('Review your order')}</h2><div id="estimate" aria-live="polite">${estimate(p,t)}</div><p class="note">${t('Delivery fee is added at checkout.')}</p>${note(t)}<div class="order-action"><button class="btn primary wide" type="submit" ${validPlan(p)?'':'disabled'}><span class="mobile-order-total" id="planner-total">${rupees(amount(p))} · </span>${t(s.cart?'Update cart':'Add to cart')}</button></div><p id="error" role="alert"></p></aside></form></div>`;
}
function empty(t,title){return `<div class="wrap page narrow"><div class="panel centered">${icon('bag')}<h1>${t(title)}</h1>${btn('/bulk-orders',t('Plan an Order'))}</div></div>`}
function cart(t,s){
 if(!s.cart)return empty(t,'Your cart is empty.');
 return `<div class="wrap page narrow"><p class="eyebrow">${t('Order details')}</p><h1>${t('Your cart')}</h1><div class="panel"><h2>${t('Your gathering')}</h2><p>${t('Guests')} · ${s.cart.guests}</p>${estimate(s.cart,t)}<p class="note">${t('Delivery fee is added at checkout.')}</p>${note(t)}<div class="actions"><div class="order-action">${btn('/checkout',t('Continue to checkout'))}</div>${btn('/bulk-orders',t('Edit menu'),'light')}<button id="remove" class="plain">${t('Remove order')}</button></div></div></div>`;
}
function checkout(t,s){
 if(!s.cart)return empty(t,'Your cart is empty.');
 const val=k=>esc(s.fields?.[k]||'');const delivery=s.fields?.method==='Delivery';
 const field=(key,label,type,attrs,wide='')=>`<label class="${wide}">${t(label)}<input name="${key}" type="${type}" value="${val(key)}" ${attrs} required></label>`;
 return `<div class="wrap page"><p class="eyebrow">${t('Your gathering')} · ${s.cart.guests} ${t('Guests')}</p><h1>${t('Checkout')}</h1><form id="checkout" class="columns"><div class="panel field-grid">
 ${field('name','Your name','text','autocomplete="name" maxlength="80"')}${field('phone','Mobile number','tel','autocomplete="tel" inputmode="tel" maxlength="18" placeholder="+91"')}
 <label class="span">${t('Occasion')}<select name="occasion">${occasions.map(o=>`<option value="${o}" ${o===s.fields?.occasion?'selected':''}>${t(o)}</option>`).join('')}</select></label>
 <p class="span booking-note">${t('Freshly prepared, just for you! Please place your order at least one day in advance. Same-day orders are not available, as we require sufficient time to prepare your food with care.')}</p>
 ${field('date','Event date','date',`min="${tomorrowIST()}"`)}<label>${t('Required time (IST)')}<select required name="time"><option value="">—</option>${eveningSlots.map(slot=>`<option value="${slot}" ${s.fields?.time===slot?'selected':''}>${Number(slot.slice(0,2))-12}${slot.slice(2)} PM</option>`).join('')}</select></label><p class="span note" id="schedule-error" role="status"></p>
 <fieldset class="span"><legend>${t('Receive your order')}</legend><div class="radios">${['Pickup','Delivery'].map(m=>`<label><input type="radio" name="method" value="${m}" ${(m==='Delivery')===delivery?'checked':''}>${t(m)}</label>`).join('')}</div></fieldset>
 <div class="span" id="fulfil"></div><label class="span">${t('Special instructions (optional)')}<textarea name="notes" maxlength="500" rows="3">${val('notes')}</textarea></label><div class="span"><p class="note">${t('WhatsApp will open with your order. Tap Send to message the kitchen.')}</p><div class="order-action"><button class="btn primary wide" type="submit"> ${t('Order on WhatsApp')} · <span id="place-total">${rupees(amount(s.cart)+(delivery?shop.deliveryCharge:0))}</span></button></div><p id="error" role="alert"></p></div></div><aside class="summary panel"><h2>${t('Order summary')}</h2><div id="estimate">${estimate(s.cart,t,delivery?shop.deliveryCharge:0)}</div>${note(t)}<p class="note">${t('The kitchen will confirm availability and the final amount with you.')}</p></aside></form></div>`;
}
function fulfil(t,delivery,fields={}){
 if(!delivery)return `<p class="note">${esc(shop.pickupAddress)||t('Pickup address will be confirmed with your booking.')}</p>`;
 const field=(key,label,max,attrs='')=>`<label>${t(label)}<input name="${key}" maxlength="${max}" value="${esc(fields[key]??(key==='street'?fields.address:'')??'')}" ${attrs}></label>`;
 return `<fieldset class="delivery-location"><legend>${t('Delivery location')}</legend><div class="actions"><button type="button" class="btn light" id="locate">${t('Use My Current Location')}</button><button type="button" class="btn light" id="manual">${t('Enter Address Manually')}</button></div><label>${t('Search address')}<input id="search-query" type="search" maxlength="180"></label><button type="button" id="find-address" class="chip">${t('Search address')}</button><div id="search-results"></div><p class="note" role="status" id="gps-status"></p><div id="pin-panel" hidden><span id="accuracy"></span><p id="map-status" role="status"></p><div id="delivery-map" aria-label="${t('Delivery pin')}"></div><p class="note">${t('Move the marker or tap the map, then confirm your pin.')}</p><button type="button" class="chip" id="map-address">${t('Get address from map')}</button><p role="status" class="note" id="address-status"></p><output id="coords"></output><a id="view-pin" class="under" target="_blank" rel="noopener noreferrer" hidden>${t('Open in Google Maps')}</a> <button type="button" class="chip" id="confirm-pin">${t('Confirm delivery pin')}</button></div><div class="address-fields">${field('house','House / flat number',60)}${field('street','Street',100,'autocomplete="address-line1"')}${field('locality','Area',80)}${field('landmark','Landmark (optional)',80)}${field('city','City',80,'autocomplete="address-level2"')}${field('postal','PIN code',6,'inputmode="numeric" pattern="[1-9][0-9]{5}" autocomplete="postal-code"')}</div>${shop.deliveryAreas.length?`<label>${t('Service area')}<select required name="area"><option value="">—</option>${shop.deliveryAreas.map(a=>`<option ${a===fields.area?'selected':''}>${esc(a)}</option>`).join('')}</select></label>`:''}</fieldset>`;
}
function contacts(t){const num=shop.phone.replace(/[^\d+]/g,''),wa=shop.whatsapp.replace(/\D/g,'');return [wa?btn('https://wa.me/'+wa,'WhatsApp','light'):'',num?btn('tel:'+num,esc(shop.phone),'light'):'',shop.email?btn('mailto:'+esc(shop.email),esc(shop.email),'light'):''].join('')}
function contact(t){return `<div class="wrap page"><p class="eyebrow">${t('Tamil Nadu')}</p><h1>${t('Contact our kitchen')}</h1><div class="info-grid"><section class="panel"><h2>${t('Your gathering')}</h2><p>${t('Planning a gathering? Send your details with a booking request so our family can follow up.')}</p><div class="actions">${btn('/bulk-orders',t('Plan an Order'))}${contacts(t)}</div></section><section class="panel"><h2>${t('Service locations')}</h2><p>${shop.deliveryAreas.length?shop.deliveryAreas.map(esc).join(' · '):t('Tamil Nadu')}</p><p>${t('Delivery coverage and pickup details are confirmed for each booking.')}</p>${shop.pickupAddress?`<p>${esc(shop.pickupAddress)}</p>`:''}</section></div></div>`}
function render(path,lang='en',s={}){
 const t=k=>translate(lang,k);
 const nav=[['/','Home'],['/about','About Us'],['/menu','Food Menu'],['/bulk-orders','Bulk Orders'],['/contact','Contact']];
 const links=nav.map(([p,n])=>`<a href="${p}" ${path===p?'aria-current="page"':''}>${t(n)}</a>`).join('');
 const body=({'/':()=>home(t),'/menu':()=>menu(t),'/about':()=>about(t,lang),'/bulk-orders':()=>bulk(t,s),'/cart':()=>cart(t,s),'/checkout':()=>checkout(t,s),'/contact':()=>contact(t)})[path]?.()||`<div class="wrap page centered"><p class="eyebrow">404</p><h1>${t('Page not found')}</h1>${btn('/',t('Back to home'))}</div>`;
 return `<a class="skip" href="#main">${t('Skip to content')}</a><header class="mast"><div class="head-inner">${logo}<nav aria-label="${t('Menu')}" class="desktop-nav">${links}</nav><div class="tools"><label class="lang">${icon('globe')}<select id="language" aria-label="${t('Language')}">${[['en','EN'],['ta','தமிழ்'],['hi','हिन्दी']].map(([v,n])=>`<option value="${v}" ${lang===v?'selected':''}>${n}</option>`).join('')}</select></label><a class="bag" href="/cart" aria-label="${t('Cart')}">${icon('bag')}${s.cart?'<i>1</i>':''}</a><button id="hamburger" aria-label="${t('Menu')}" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button></div></div><nav id="mobile-nav" hidden>${links}</nav></header><main id="main">${body}</main><footer class="footer"><div class="wrap foot-inner"><div>${logo}<p>${t('A Rajasthani kitchen in Tamil Nadu')}</p></div><nav>${links}</nav><small>© ${new Date().getFullYear()} Sharmaji Foods</small></div></footer>${['/','/about','/contact','/menu'].includes(path)?`<div class="sticky-cta">${btn('/bulk-orders',t('Order Now'))}</div>`:''}`;
}


;(()=>{
const path=document.body.dataset.page;
const storage=(store,key,fallback)=>{try{return JSON.parse(store.getItem(key))??fallback}catch{return fallback}};
let lang=storage(localStorage,'sf.language','en');
if(!['en','ta','hi'].includes(lang))lang='en';
const t=k=>translate(lang,k);
const previousCart=storage(localStorage,'sf.cart',null);
let cart=restoreCart(previousCart);
if(previousCart){
 if(cart)localStorage.setItem('sf.cart',JSON.stringify(cart));
 else{localStorage.removeItem('sf.cart');sessionStorage.setItem('sf.review','1')}
}
let plan=structuredClone(cart||freshPlan());
const categoryDrafts={};
const dish=new URLSearchParams(location.search).get('dish');
const targetCategory=parathaIds.includes(dish)?'parathas':['chapati','ghee-chapati'].includes(dish)?dish:null;
if(targetCategory&&targetCategory!==plan.category)plan=freshPlan(targetCategory);
if(parathaIds.includes(dish))selectVariety(plan,dish);
if(sabjiIds.includes(dish)){
 if(plan.category==='parathas')plan.extraSabjis=[...new Set([...plan.extraSabjis,dish])];
 else{chooseSabji(plan.items,dish);plan.extraSabjis=plan.extraSabjis.filter(id=>id!==dish)}
}
if(quantityIds.includes(dish)&&available(dish)&&!plan.items[dish])plan.items[dish]=1;
let fields=storage(sessionStorage,'sf.fields',{});
const fileCheckout=location.protocol==='file:'||Boolean(document.body.dataset.page);
const save=(store,k,v)=>store.setItem(k,JSON.stringify(v));
const q=sel=>document.querySelector(sel);
function persistFields(form){
 const values=Object.fromEntries(new FormData(form));
 fields={...fields,...values}; save(sessionStorage,'sf.fields',fields);
}
let releaseMap=()=>{};
function draw(){
 releaseMap();releaseMap=()=>{};
 document.documentElement.lang=lang;
 document.title=path==='/'?'Sharmaji Foods · '+t('A Rajasthani kitchen in Tamil Nadu'):t(routes[path]||'Page not found')+' · Sharmaji Foods';
 q('#app').innerHTML=localLinks(render(path,lang,{cart,plan,fields}));
 q('#language').onchange=e=>{lang=e.target.value;save(localStorage,'sf.language',lang);draw()};
 q('#hamburger').onclick=e=>{const nav=q('#mobile-nav');nav.hidden=!nav.hidden;e.currentTarget.setAttribute('aria-expanded',String(!nav.hidden))};
 q('#mobile-nav').onkeydown=e=>{if(e.key==='Escape'){q('#hamburger').click();q('#hamburger').focus()}};
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  document.querySelectorAll('[data-group]').forEach(el=>el.hidden=b.dataset.filter!=='All dishes'&&el.dataset.group!==b.dataset.filter);
 });
 if(path==='/cart'&&cart&&sessionStorage.getItem('sf.cartUpdated')){
  const message=document.createElement('p');message.setAttribute('role','status');message.textContent=t('Cart updated.');
  q('main h1').after(message);sessionStorage.removeItem('sf.cartUpdated');
 }
 const root=q('#app');
 root.addEventListener('error',onImageError,true);
 root.oninvalid=null;
 root.addEventListener('invalid',onInvalid,true);
 root.addEventListener('input',clearError);
 if(sessionStorage.getItem('sf.review')&&['/cart','/bulk-orders','/checkout'].includes(path)){
  const msg=document.createElement('p');msg.setAttribute('role','status');msg.textContent=t('Choose one category to rebuild your previous mixed order.');q('main h1').after(msg);
 }
 for(const link of root.querySelectorAll('[data-side-add]'))link.onclick=event=>{
  if(!cart||!available('bujji'))return;
  event.preventDefault();cart.items.bujji=Math.min(500,cart.items.bujji+1);
  save(localStorage,'sf.cart',cart);sessionStorage.setItem('sf.cartUpdated','1');
  location.assign(document.body.dataset.page?'cart.html':'/cart');
 };
 if(q('#planner'))bindPlanner();
 if(q('#checkout'))bindCheckout();
 if(q('#remove'))q('#remove').onclick=()=>{cart=null;plan=freshPlan();localStorage.removeItem('sf.cart');sessionStorage.removeItem('sf.request');draw()};

}
function onImageError(event){
 const img=event.target;if(img.tagName!=='IMG')return;
 const label=document.createElement('span');
 label.className='photo-fallback';label.textContent=img.alt+' · '+t('Photo unavailable');img.replaceWith(label);
}
function onInvalid(event){
 const schedule=['date','time'].includes(event.target.name);
 const msg=t(schedule?'Choose tomorrow or later and an evening slot at least 12 hours ahead.':'Check this field.');
 event.target.setCustomValidity(msg);
 if(schedule&&q('#schedule-error'))q('#schedule-error').textContent=msg;
}
function clearError(event){event.target.setCustomValidity?.('')}
function bindPlanner(){
 const f=q('#planner');
 function update(e){
  const guests=Number(f.elements.guests.value);
  if(e?.target.name==='category'&&e.target.value!==plan.category){
   categoryDrafts[plan.category]=structuredClone(plan);
   const next=categoryDrafts[e.target.value]||freshPlan(e.target.value);
   next.guests=guests;
   for(const id of quantityIds)if(!['chapati','ghee-chapati',...parathaIds].includes(id))next.items[id]=plan.items[id];
   plan=next;draw();q('[name=category]:checked').focus();return;
  }
  if(e?.target.name==='variety'){
   selectVariety(plan,e.target.value);draw();q('[name=variety]').focus();return;
  }
  plan.guests=guests;
  for(const id of quantityIds)plan.items[id]=Number(f.elements[id]?.value||0);
  const included=f.elements.sabji?.value;
  chooseSabji(plan.items,included);
  plan.extraSabjis=[];
  for(const box of f.querySelectorAll('[name=extraSabji]')){
   box.disabled=box.value===included;
   box.closest('label').hidden=box.disabled;
   if(box.disabled)box.checked=false;
   if(box.checked)plan.extraSabjis.push(box.value);
  }
  for(const input of f.querySelectorAll('input[type=number]')){
   const number=input.valueAsNumber;
   input.previousElementSibling.disabled=!(number>Number(input.min));
   input.nextElementSibling.disabled=number>=Number(input.max);
  }
  if(q('#portion-progress')){
   q('#portion-progress').textContent=progressText(plan,t);
   q('#portion-meter').value=Math.min(5,parathaCount(plan));
  }
  f.querySelector('[type=submit]').disabled=!validPlan(plan);
  q('#planner-total').textContent=rupees(amount(plan))+' · ';
  q('#estimate').innerHTML=estimate(plan,t);q('#error').textContent='';
 }
 f.oninput=update;
 f.addEventListener('focusout',e=>{
  const input=e.target;
  if(input.type!=='number')return;
  input.value=Math.max(Number(input.min),Math.min(Number(input.max),Math.floor(input.valueAsNumber||0)));
  update();
 });
 f.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const input=b.parentElement.querySelector('input');input.value=Math.min(Number(input.max),Math.max(Number(input.min),Number(input.value)+Number(b.dataset.step)));update({target:input})});
 f.onsubmit=e=>{e.preventDefault();update();if(!validPlan(plan)){q('#error').textContent=t('Minimum chapati order')+' · '+shop.minChapatis;return}sessionStorage.removeItem('sf.review');save(localStorage,'sf.cart',plan);sessionStorage.setItem('sf.cartUpdated','1');location.assign('cart.html')};
}
function bindLocation(form){
 const panel=q('#pin-panel'), status=q('#gps-status');
 const buttons={gps:q('#locate'),manual:q('#manual')};
 const mode=()=>fields.locationMode==='gps'?'gps':'manual';
 let map=null,marker=null,candidate=null,request=0;
 const active=()=>panel.isConnected&&form.elements.method.value==='Delivery';
 function sync(){
  const gps=mode()==='gps';
  buttons.gps.setAttribute('aria-pressed',String(gps));
  buttons.manual.setAttribute('aria-pressed',String(!gps));
  for(const key of requiredAddressKeys)form.elements[key].required=!gps;
 }
 function pinLink(pin){
  const link=q('#view-pin');link.hidden=!validPin(pin);
  if(link.hidden)link.removeAttribute('href');else link.href=mapsLink(pin);
 }
 function savePin(pin){
  pinLink(pin);
  fields.pin=pin;
  save(sessionStorage,'sf.fields',fields);
 }
 function selectPin(point){
  q('#address-status').textContent='';
  candidate={lat:Number(point.lat.toFixed(6)),lng:Number(point.lng.toFixed(6))};
  savePin(null);
  marker?.setLngLat(candidate);
  q('#coords').textContent=candidate.lat+', '+candidate.lng;
  q('#confirm-pin').disabled=false;
 }
 function showMap(pin){
  panel.hidden=false;
  try{
   if(!map){
    map=new maplibregl.Map({container:q('#delivery-map'),style:shop.mapStyle,center:pin,zoom:16,attributionControl:false});
    map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');
    map.addControl(new maplibregl.AttributionControl({compact:true,customAttribution:'<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}));
    map.on('error',()=>{if(active()&&!panel.hidden)q('#map-status').textContent=t('Map tiles unavailable. Verify the coordinates or enter your address manually.')});
    marker=new maplibregl.Marker({draggable:true,color:'#681d2b'}).setLngLat(pin).addTo(map);
    marker.on('dragend',()=>selectPin(marker.getLngLat()));
    map.on('click',e=>selectPin(e.lngLat));
   }else{map.resize();map.jumpTo({center:pin,zoom:16});marker.setLngLat(pin)}
  }catch{q('#map-status').textContent=t('Map unavailable. Enter your address manually.')}
  candidate={lat:pin.lat,lng:pin.lng};
  q('#coords').textContent=pin.lat.toFixed(6)+', '+pin.lng.toFixed(6);
  q('#confirm-pin').disabled=false;
  return true;
 }
 buttons.manual.onclick=()=>{
  request++;fields.locationMode='manual';savePin(null);candidate=null;
  panel.hidden=true;status.textContent='';sync();form.elements.house.focus();
 };
 buttons.gps.onclick=()=>{
  fields.locationMode='gps';savePin(null);candidate=null;panel.hidden=true;sync();
  const current=++request;
  if(!window.isSecureContext||!navigator.geolocation){status.textContent=t('GPS is unavailable. Enter your address manually.');return}
  status.textContent=t('Locating you…');
  navigator.geolocation.getCurrentPosition(pos=>{
   if(!active()||request!==current||mode()!=='gps')return;
   const point={lat:pos.coords.latitude,lng:pos.coords.longitude};
   if(!validPin(point)){status.textContent=t('GPS is unavailable. Enter your address manually.');return}
   buttons.gps.textContent=t('Refresh location');q('#accuracy').textContent='GPS ±'+Math.round(pos.coords.accuracy)+' m';
   if(showMap(point))status.textContent=(pos.coords.accuracy>100?t('Approximate location. Adjust the pin before confirming.'):t('Confirm your delivery pin.'))+' ±'+Math.round(pos.coords.accuracy)+' m';
  },err=>{
   if(active()&&request===current)status.textContent=t(err.code===1?'Location permission denied. Enter your address manually.':'GPS is unavailable. Enter your address manually.');
  },{enableHighAccuracy:true,timeout:15000,maximumAge:0});
 };
 const search=q('#find-address'),query=q('#search-query'),results=q('#search-results');
 query.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();search.click()}};
 search.onclick=async()=>{
  const term=query.value.trim();
  if(!term){query.focus();return}
  const ticket=++request;
  search.disabled=true;results.replaceChildren();status.textContent=t('Finding address…');
  try{
   const params=new URLSearchParams({q:term,format:'jsonv2',limit:5,countrycodes:'in','accept-language':lang});
   const response=await fetch(shop.addressSearch+'?'+params,{signal:AbortSignal.timeout(10000)});
   if(!response.ok)throw Error();
   const matches=await response.json();
   if(!active()||ticket!==request)return;
   status.textContent=t('No results. Try a nearby street or enter the address manually.');
   for(const result of matches){
    const pin={lat:Number(result.lat),lng:Number(result.lon)};
    if(!validPin(pin)||!result.display_name)continue;
    const button=document.createElement('button');button.type='button';button.className='chip';button.textContent=result.display_name;
    button.onclick=()=>{
     fields.locationMode='gps';savePin(null);sync();results.replaceChildren();
     q('#accuracy').textContent='';q('#address-status').textContent='';
     showMap(pin);status.textContent=t('Confirm your delivery pin.');
    };
    results.append(button);status.textContent='';
   }
  }catch{if(active()&&ticket===request)status.textContent=t('Search unavailable. Enter your address manually.')}
  finally{setTimeout(()=>{search.disabled=false},1000)}
 };
 const lookup=q('#map-address'),message=q('#address-status');
 lookup.onclick=async()=>{
  if(!validPin(candidate)||lookup.disabled)return;
  const point=candidate, snapshot=Object.fromEntries(addressKeys.map(key=>[key,form.elements[key].value]));
  const params=new URLSearchParams({format:'jsonv2',addressdetails:'1',lat:point.lat,lon:point.lng,'accept-language':lang});
  lookup.disabled=true;message.textContent=t('Finding address…');
  const stillCurrent=()=>active()&&candidate===point&&mode()==='gps';
  try{
   const response=await fetch(shop.reverseGeocoder+'?'+params,{signal:AbortSignal.timeout(10000)});
   if(!response.ok)throw Error();
   const {address:a}=await response.json();
   if(!a)throw Error();
   if(!stillCurrent())return;
   const mapped={house:a.house_number,street:a.road||a.pedestrian||a.residential,locality:a.suburb||a.neighbourhood||a.village,city:a.city||a.town||a.village||a.county,postal:a.postcode};
   if(!Object.values(mapped).some(Boolean))throw Error();
   for(const [key,value] of Object.entries(mapped)){
    const input=form.elements[key];
    if(value&&input.value===snapshot[key])input.value=String(value).slice(0,input.maxLength);
   }
   persistFields(form);message.textContent=t('Review the address below.');
  }catch{if(stillCurrent())message.textContent=t('Address unavailable. Enter it below or share the pin.')}
  finally{setTimeout(()=>{lookup.disabled=false},1000)}
 };
 q('#confirm-pin').onclick=()=>{
  if(!validPin(candidate))return;
  if(message.textContent!==t('Review the address below.'))lookup.click();
  savePin(candidate);q('#confirm-pin').disabled=true;
  status.textContent=t('Delivery pin confirmed.');
 };
 sync();
 if(mode()==='gps'&&validPin(fields.pin)&&showMap(fields.pin)){
  pinLink(fields.pin);q('#confirm-pin').disabled=true;status.textContent=t('Delivery pin confirmed.');
 }
 return ()=>{request++;map?.remove()};
}

function bindCheckout(){
 const form=q('#checkout');
 function method(){
  const delivery=form.elements.method.value==='Delivery';
  releaseMap();releaseMap=()=>{};
  q('#fulfil').innerHTML=fulfil(t,delivery,fields);
  q('#estimate').innerHTML=estimate(cart,t,delivery?shop.deliveryCharge:0);
  if(delivery)releaseMap=bindLocation(form);
  q('#place-total').textContent=rupees(amount(cart)+(delivery?shop.deliveryCharge:0));
 }
 function schedule(){
  const date=form.elements.date,time=form.elements.time;
  date.min=tomorrowIST();date.setCustomValidity('');time.setCustomValidity('');
  for(const option of time.options)if(option.value)option.disabled=!date.value||!futureEvent(date.value,option.value);
  const invalid=(date.value&&date.value<date.min)||(date.value&&time.value&&!futureEvent(date.value,time.value));
  q('#schedule-error').textContent=invalid?t('Choose tomorrow or later and an evening slot at least 12 hours ahead.'):'';
  if(invalid)(date.value<date.min?date:time).setCustomValidity(q('#schedule-error').textContent);
 }
 method();schedule();
 form.oninput=()=>persistFields(form);
 form.onchange=e=>{persistFields(form);if(e.target.name==='method')method();if(['date','time'].includes(e.target.name))schedule()};
 form.onsubmit=async e=>{
  e.preventDefault();persistFields(form);
  if(!futureEvent(fields.date,fields.time)){q('#error').textContent=t('Choose tomorrow or later and an evening slot at least 12 hours ahead.');return}
  if(!/^(?:\+?91)?[6-9]\d{9}$/.test(fields.phone.replace(/[\s()-]/g,''))){form.elements.phone.setCustomValidity(t('Please check the form and try again.'));form.elements.phone.reportValidity();form.elements.phone.oninput=()=>form.elements.phone.setCustomValidity('');return}
  const delivery=fields.method==='Delivery';
  const order={...fields,plan:cart,area:delivery?(fields.area||''):'',address:delivery?formatAddress(fields):'',locationMode:fields.locationMode==='gps'?'gps':'manual'};
  if(!delivery)for(const key of addressKeys)delete order[key];
  order.pin=delivery&&order.locationMode==='gps'?fields.pin:null;
  if(delivery&&!validDelivery(order)){
   q('#error').textContent=t(order.locationMode==='gps'?'Confirm your delivery pin.':'Complete your delivery address.');
   if(order.locationMode==='gps')q('#gps-status').textContent=q('#error').textContent;
   (order.locationMode==='gps'?q('#locate'):form.elements.house).focus();return;
  }
  const button=form.querySelector('button[type=submit]');const originalButton=button.innerHTML;button.disabled=true;button.textContent=t('Sending…');q('#error').textContent='';
  const signature=JSON.stringify(order);
  let token=storage(sessionStorage,'sf.request',null);
  if(!token||token.signature!==signature){token={id:crypto.randomUUID(),signature};save(sessionStorage,'sf.request',token)}
  try{
   if(fileCheckout){
    const fee=order.method==='Delivery'?shop.deliveryCharge:0;
    location.assign(whatsappOrderUrl({...order,id:token.id,fee,total:amount(cart)+fee},t));
    return;
   }
   const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...order,id:token.id})});
   if(!response.ok)throw new Error(response.status===429?'Too many requests. Please try again later.':response.status===400?'Please check the form and try again.':'We could not save your request. Your cart is still here. Please retry.');
   const saved=await response.json();
   location.assign(whatsappOrderUrl(saved,t));
  }catch(err){
   q('#error').textContent=t(err.message?.includes('Please')?err.message:'We could not save your request. Your cart is still here. Please retry.');
  }finally{
   button.disabled=false;button.innerHTML=originalButton;
  }
 };
}
draw();

})();
