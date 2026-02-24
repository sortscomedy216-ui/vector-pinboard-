export default function ModerationPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="container mx-auto p-4 md:p-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-4">
          उपयोगकर्ता सामग्री मॉडरेशन नीति
        </h1>
        <h2 className="text-2xl font-semibold mt-6">Harivant Home Services</h2>
        <p className="mt-2 text-muted-foreground">
          प्रभावी तिथि: 01 जनवरी 2026
        </p>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          1. परिचय
        </h3>
        <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
          <li>
            Harivant Home Services एक डिजिटल प्लेटफ़ॉर्म है जो ग्राहकों और स्वतंत्र
            सेवा प्रदाताओं (जैसे प्लंबर, इलेक्ट्रीशियन, बढ़ई, पेंटर आदि) को आपस
            में जोड़ता है।
          </li>
          <li>
            सेवा प्रदाताओं द्वारा दर्ज की गई प्रोफ़ाइल जानकारी (नाम, मोबाइल नंबर,
            सेवा श्रेणी, क्षेत्र, विवरण आदि) को उपयोगकर्ता-जनित सामग्री माना
            जाएगा।
          </li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          2. अनिवार्य पूर्व-स्वीकृति प्रणाली
        </h3>
        <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
          <li>
            प्रत्येक नई प्रोफ़ाइल प्रारंभ में “लंबित स्वीकृति” (Pending
            Approval) स्थिति में रहेगी।
          </li>
          <li>
            प्रोफ़ाइल केवल एडमिन द्वारा सत्यापन के बाद ही सार्वजनिक रूप से
            प्रदर्शित की जाएगी।
          </li>
          <li>
            बिना स्वीकृति कोई भी प्रोफ़ाइल ग्राहकों को दिखाई नहीं जाएगी।
          </li>
          <li>
            यह प्रक्रिया गलत, भ्रामक या अवैध जानकारी को रोकने के लिए लागू की गई
            है।
          </li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          3. प्रतिबंधित सामग्री
        </h3>
        <p className="mt-4 text-muted-foreground">
          निम्न प्रकार की सामग्री पूर्णतः प्रतिबंधित है:
        </p>
        <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
          <li>गलत, भ्रामक या फर्जी जानकारी</li>
          <li>किसी अन्य व्यक्ति की पहचान का दुरुपयोग</li>
          <li>अवैध सेवाओं का प्रचार</li>
          <li>आपत्तिजनक, अश्लील या हिंसक सामग्री</li>
          <li>धोखाधड़ी या ठगी से संबंधित गतिविधि</li>
        </ul>
        <p className="mt-4 text-muted-foreground">
          ऐसी सामग्री पाए जाने पर प्रोफ़ाइल तुरंत हटाई या स्थायी रूप से निलंबित
          की जा सकती है।
        </p>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          4. शिकायत और रिपोर्ट प्रणाली
        </h3>
        <p className="mt-4 text-muted-foreground">
          यदि किसी उपयोगकर्ता को किसी प्रोफ़ाइल में गलत जानकारी, अनुचित व्यवहार
          या संदिग्ध गतिविधि दिखाई देती है, तो वह प्लेटफ़ॉर्म के माध्यम से एडमिन
          को सूचित कर सकता है।
        </p>
        <p className="mt-4 text-muted-foreground">
          एडमिन आवश्यक जांच के बाद उचित कार्रवाई करेगा, जिसमें शामिल हो सकता है:
        </p>
        <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
          <li>प्रोफ़ाइल निलंबन</li>
          <li>स्थायी प्रतिबंध</li>
          <li>संबंधित अधिकारियों को सूचना (यदि आवश्यक हो)</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          5. शून्य सहनशीलता नीति
        </h3>
        <p className="mt-4 text-muted-foreground">
          Harivant Home Services धोखाधड़ी, उत्पीड़न, आपराधिक गतिविधि और किसी भी
          प्रकार के दुरुपयोग के प्रति शून्य सहनशीलता नीति अपनाता है।
        </p>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          6. एडमिन के अधिकार
        </h3>
        <p className="mt-4 text-muted-foreground">
          एडमिन को पूर्ण अधिकार है कि वह किसी भी प्रोफ़ाइल को अस्वीकार, निलंबित
          या हटाए, यदि वह प्लेटफ़ॉर्म की नीतियों का उल्लंघन करती है।
        </p>
      </div>
    </main>
  );
}
