export interface Product {
  id: string;
  name: string;
  symptoms: string[];
  properties: string[];
  description: string;
  instructions: string;
  price: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Actiflex",
    symptoms: ["joints", "bones"],
    properties: [
      "Bamboo - Bambuosa arudinacea Willd",
      "(manna) powder 150mg", 
      "Boswellia - Boswellia serrata Roxb", 
      "(resin) dry extract titrated at 65% in boswellic acids 50mg",
      "Boswellia - Boswellia serrata Roxb", 
      "(resin) powder 50mg, natural gelatin"
    ],
    description: "Food supplement containing Boswellia serrata Roxb., which may be useful in supporting physiological joint function.",
    instructions: "Oral route 2 capsules 3 times a day, before meals",
    price: "$32.00",
    image: "image_1"
  },
  {
    id: "2",
    name: "Gastractic Plus",
    symptoms: ["digestive system"],
    properties: [
      "Fructose" ,
      "Calcium carbonate",
      "Sweeteners: Sorbitol, Xylitol",
      "mono and diglycerides of fatty acids", 
      "silicon dioxide",
      "Magnesium carbonate"
    ],
    description: "Food supplement with sugar and sweeteners containing Pistacia lentiscus L. which may be useful in supporting the physiological function of the digestive system.",
    instructions: "1 tablet 3 times a day or as needed, 30 minutes before meals.",
    price: "$28.00",
    image: "image_2"
  },
  {
    id: "3",
    name: "Lithotame",
    symptoms: ["bones" , "nervous system", "osteoporosis", "arthritis"],
    properties: [
      "726 mg of calcium (91% NRV*)",
      "66 mg of magnesium (18% NRV*)"
    ],
    description: "Lithotamnium calcareum is a red algae, consisting of a robust calcareous thallus, extremely rich in calcium, magnesium, and silicon, in a highly bioavailable organic form . The organic mineral salts it is composed of promote the synthesis of collagen and elastin and stimulate osteopoietic cells, essential for the formation of bones, teeth and for maintaining the elasticity of connective tissue. Effective for osteoporosis and degenerative osteoarticular problems such as arthritis and arthrosis. It helps counteract bone decalcification and can be useful in cases of fractures.",
    instructions: "2 caps twice a day, before meals",
    price: "$28.00",
    image: "image_3"
  },
  {
    id: "4",
    name: "Allerin",
    symptoms: ["allergy", "antihistamine","respiratory system","sneezing"],
    properties: [
      "Justicia adhatoda powder 150mg", 
      "Perilla frutescens",
      "Britton powder 150mg",
      "Ribes nigrum dry extract 1%" ],
    description: "Allerin is the natural ally you're looking for. It helps you fight the annoying symptoms of allergies.",
    instructions: " 1 capsule 3 times a day",
    price: "$24.00",
    image: "image_4"
  }
];
