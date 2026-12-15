export type Review = {
  quote: string;
  author: string;
  project?: string;
};

export const reviews: Review[] = [
  // Add more customer reviews here as Jorge collects them.
  {
    quote:
      "Wow! Jason and his team did the finish work and painting of new cabinets, book shelves and floating shelves installed in 3 rooms of our new home - 2 offices and a great room. I could not be happier with the process or the outcome! Jason was a delight to do business with.\n\nArturo is an artist in the truest sense of the word. He's detailed, a perfectionist, a master masker, and has the pride in his work that seems to be the exception rather than the rule these days. And there was zero clean-up afterward - he left each workspace as clean as he found it. Arturo has been with Kitchen FX for 15 years now, and I wouldn’t trust my finish work to anyone else. The shelves looked so good, I almost hated to put books in them, but they’re both working offices, so...\n\nThank you to Arturo, Greg, Jason and the Kitchen FX team - I highly recommend.",
    author: "Former client",
    project: "A 5-star review from Jorge's years at Kitchen FX, before founding Salazar's Pro Finishes",
  },
];
