export default function DataSafetyPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="container mx-auto p-4 md:p-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-4">
          डेटा सुरक्षा घोषणा (Data Safety Declaration)
        </h1>
        <h2 className="text-2xl font-semibold mt-6">Harivant Home Services</h2>
        <p className="mt-2 text-muted-foreground">
          प्रभावी तिथि: 01 जनवरी 2026
        </p>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          1. डेटा संग्रह
        </h3>
        <p className="mt-4 text-muted-foreground">
          Harivant Home Services निम्न सीमित जानकारी एकत्र करता है:
        </p>
        <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
          <li>सेवा प्रदाता का नाम</li>
          <li>मोबाइल नंबर</li>
          <li>सेवा श्रेणी</li>
          <li>क्षेत्र / स्थान</li>
          <li>वैकल्पिक विवरण</li>
        </ul>
        <p className="mt-4 text-muted-foreground">
          ग्राहकों से अनिवार्य पंजीकरण नहीं लिया जाता।
        </p>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          2. डेटा उपयोग का उद्देश्य
        </h3>
        <p className="mt-4 text-muted-foreground">
          संग्रहित जानकारी का उपयोग केवल निम्न उद्देश्यों के लिए किया जाता है:
        </p>
        <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
          <li>ग्राहकों और सेवा प्रदाताओं को जोड़ना</li>
          <li>प्रोफ़ाइल सत्यापन</li>
          <li>प्रशासनिक समीक्षा</li>
          <li>सेवा श्रेणी और क्षेत्र के आधार पर सूची प्रदर्शित करना</li>
        </ul>
        <p className="mt-4 text-muted-foreground">
          डेटा का उपयोग विज्ञापन, सोशल ट्रैकिंग या थर्ड-पार्टी मार्केटिंग के लिए
          नहीं किया जाता।
        </p>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          3. डेटा साझा करना
        </h3>
        <p className="mt-4 text-muted-foreground">
          Harivant किसी भी उपयोगकर्ता का व्यक्तिगत डेटा किसी तृतीय पक्ष को बेचता
          या किराए पर नहीं देता।
        </p>
        <p className="mt-4 text-muted-foreground">
          कानूनी आवश्यकता होने पर संबंधित सरकारी प्राधिकरण को जानकारी प्रदान की जा
          सकती है।
        </p>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          4. डेटा सुरक्षा उपाय
        </h3>
        <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
          <li>सर्वर-साइड प्रमाणीकरण लागू है।</li>
          <li>एडमिन लॉगिन सुरक्षित है।</li>
          <li>कोई भी प्रोफ़ाइल सार्वजनिक होने से पहले सत्यापित की जाती है।</li>
          <li>अनधिकृत पहुंच रोकने के लिए तकनीकी सुरक्षा उपाय अपनाए गए हैं।</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          5. उपयोगकर्ता अधिकार
        </h3>
        <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
          <li>
            सेवा प्रदाता अपनी प्रोफ़ाइल हटाने या संशोधित करने का अनुरोध कर सकते
            हैं।
          </li>
          <li>अनुमोदन के बाद प्रोफ़ाइल हटाई जा सकती है।</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          6. नीति में संशोधन
        </h3>
        <p className="mt-4 text-muted-foreground">
          Harivant समय-समय पर इस डेटा सुरक्षा घोषणा में संशोधन कर सकता है। संशोधित
          नीति ऐप या वेबसाइट पर प्रकाशित होते ही प्रभावी होगी।
        </p>

        <h3 className="text-xl font-semibold mt-8 border-b pb-2">
          महत्वपूर्ण घोषणा
        </h3>
        <p className="mt-4 font-semibold text-muted-foreground">
          इस ऐप का उपयोग करके उपयोगकर्ता इन नीतियों से सहमति प्रदान करता है।
        </p>
      </div>
    </main>
  );
}
