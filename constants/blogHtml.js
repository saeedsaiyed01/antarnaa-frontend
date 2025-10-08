import React from 'react';

export const GutBrainAxisBlog = () => {
    const section = (title) => (
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginTop: '2rem' }}>{title}</h2>
    );
  
    const subheading = (text) => (
      <h3 style={{ fontSize: '18px', fontWeight: '600', marginTop: '1.5rem' }}>{text}</h3>
    );
  
    const paragraph = (text) => (
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginTop: '1rem' }}>{text}</p>
    );
  
    const list = (items) => (
      <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem', listStyleType: 'disc' }}>
        {items.map((item, i) => (
          <li key={i} style={{ fontSize: '16px', marginBottom: '0.5rem' }}>{item}</li>
        ))}
      </ul>
    );

    const orderedList = (items) => (
        <ol style={{ marginTop: '0.5rem', paddingLeft: '1.5rem', listStyleType: 'decimal' }}>
          {items.map((item, i) => (
            <li key={i} style={{ fontSize: '16px', marginBottom: '0.5rem' }}>{item}</li>
          ))}
        </ol>
      );
      
  
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        {paragraph("In recent years, modern science has been buzzing about the gut-brain connection, often called the gut-brain axis. Research shows that our gut health profoundly influences our brain health — impacting mood, energy levels, mental clarity, and even emotional well-being.")}
  
        {paragraph("But did you know? Thousands of years ago, Ayurveda had already mapped out this vital link between the gut and the mind.")}
  
        {paragraph("Let’s dive into how ancient Ayurvedic wisdom explained the gut-brain axis — long before it became a topic in scientific labs.")}
  
        {section("The Gut as the \"Second Brain\" in Ayurveda")}
        {paragraph("In Ayurveda, Agni — our inner digestive fire — plays a central role in both physical and mental health. Agni is not just about digesting food; it's also about digesting thoughts, emotions, and experiences.")}
        {paragraph("When your Agni is strong:")}
        {list([
          "You digest food properly.",
          "You think clearly.",
          "You experience emotional balance."
        ])}
        {paragraph("But when your Agni becomes weak or imbalanced, Ama — the toxic byproduct of poor digestion — begins to accumulate.")}
  
        {section("What Is Ama? The Root Cause of Gut-Brain Imbalance")}
        {paragraph("Ama is a sticky, toxic substance that clogs the body's internal systems. According to Ayurveda, Ama doesn't just cause bloating and poor digestion — it also clouds the mind, leading to:")}
        {list([
          "Brain fog",
          "Anxiety",
          "Fatigue",
          "Emotional instability"
        ])}
        {paragraph("Today, modern science describes a similar phenomenon: when the gut is inflamed or unhealthy, it sends negative signals to the brain, resulting in what scientists now call gut-brain axis dysfunction.")}
        {paragraph("Ayurveda had recognized this thousands of years ago — understanding that gut toxins don't just harm the body, but also deeply disturb mental and emotional well-being.")}
  
        {section("How Ayurveda Strengthens the Gut-Brain Connection")}
        {paragraph("Ayurveda offers time-tested ways to strengthen Agni, clear out Ama, and restore the vital gut-brain link:")}
        
        {orderedList([
  <>
    {subheading("Mindful Eating")}
    {paragraph("Eating in a calm, attentive manner helps improve digestion and emotional balance.")}
  </>,
  <>
    {subheading("Ginger Water")}
    {paragraph("Sipping warm ginger water throughout the day stimulates digestive fire and removes toxins.")}
  </>,
  <>
    {subheading("Daily Detox Rituals")}
    {paragraph("Gentle Ayurvedic detox routines, like tongue scraping, Abhyanga (oil massage), and herbal cleansing, help prevent Ama buildup.")}
  </>,
  <>
    {subheading("Agni-Boosting Herbs")}
    {paragraph("Herbs like Triphala, ginger, black pepper, and cumin are traditional remedies to keep digestion strong and the mind clear.")}
  </>,
  <>
    {subheading("Balancing Lifestyle Practices")}
    {paragraph("Following a Dinacharya (daily routine) that includes adequate sleep, meditation, and exercise helps align the gut and brain naturally.")}
  </>
])}

        {section("Final Thoughts")}
        {paragraph("Modern research on the gut-brain axis beautifully validates what Ayurveda has taught for centuries: health begins in the gut, and a healthy gut nurtures a healthy mind.")}
  
        {paragraph("If you’re struggling with low energy, brain fog, anxiety, or digestive issues, Ayurveda suggests you start by tending to your Agni — your digestive fire — and cleansing out Ama to restore balance.")}
  
        {paragraph("At Antarnaa Ayurveda, we are proud to revive and share these timeless practices with the world. Explore our Ayurvedic therapies, natural remedies, and daily wellness tips to heal from within — body, mind, and soul.")}
  
      </div>
    );
  };


export const WaterTimingBlog = () => {
  const section = (title) => (
    <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginTop: '2rem' }}>{title}</h2>
  );

  const subheading = (text) => (
    <h3 style={{ fontSize: '18px', fontWeight: '600', marginTop: '1.5rem' }}>{text}</h3>
  );

  const paragraph = (text) => (
    <p style={{ fontSize: '16px', lineHeight: '1.6', marginTop: '1rem' }}>{text}</p>
  );

  const list = (items) => (
    <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' , listStyleType: 'disc'}}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: '16px', marginBottom: '0.5rem' }}>{item}</li>
      ))}
    </ul>
  );

  const orderedList = (items) => (
    <ol style={{ marginTop: '0.5rem', paddingLeft: '1.5rem', listStyleType: 'decimal' }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: '16px', marginBottom: '0.5rem' }}>{item}</li>
      ))}
    </ol>
  );
  

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>

      {paragraph("Water is essential for life. But when you drink water — especially around mealtimes — can deeply affect your digestion and overall health.")}
      {paragraph("According to Ayurveda, the timing of water intake is just as important as how much you drink.")}

      {section("Should You Drink Water Before Meals?")}
      {paragraph("Many people believe that drinking water before eating is healthy. However, Ayurveda advises caution.")}
      {list([
        "Increase Vata dosha (air and space element)",
        "Cause dryness and weakness",
        "Weaken Agni, your digestive fire"
      ])}
      {paragraph("A weakened digestive fire can lead to poor digestion, nutrient malabsorption, and even long-term gut issues.")}
      {paragraph("If you must drink water before meals (for medical reasons, for example), take only small sips, not large quantities.")}

      {section("Best Time to Drink Water: During Meals")}
      {paragraph("According to Ayurveda, the best time to drink water is exactly in the middle of the meal. Alternatively, it is acceptable to sip small amounts of water throughout the meal.")}
      {paragraph("Whether drinking exactly in the middle of the meal or sipping during it, water should make up only about one-fourth of your total meal to maintain strong digestion.")}
      {list([
        "Supports smooth digestion",
        "Aids in proper nutrient absorption",
        "Keeps Agni balanced and strong",
        "Prevents both dryness (Vata) and heaviness (Kapha)"
      ])}
      {paragraph("Think of water like a lubricant that helps your food move smoothly through the digestive tract without extinguishing the digestive fire.")}

      {section("What About Drinking Water After Meals?")}
      {paragraph("Finishing a meal and immediately drinking a big glass of water? Ayurveda strongly advises against it.")}
      {list([
        "Increase Kapha dosha (earth and water element)",
        "Slow down digestion",
        "Cause bloating, heaviness, and even weight gain"
      ])}
      {paragraph("Instead, wait at least 48 minutes after your meal before drinking significant amounts of water.")}

      {section("Quick Ayurvedic Guide: Water and Meals")}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0', fontWeight: 'bold' }}>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Timing</td>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Effect on Digestion</td>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Ayurvedic Advice</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Before Meal</td>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Increases Vata, weakens Agni</td>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Avoid large amounts</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>During Meal</td>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Supports digestion and absorption</td>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Sip small amounts</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>After Meal</td>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Increases Kapha, causes sluggish digestion</td>
            <td style={{ padding: '8px', border: '1px solid #ccc' }}>Avoid immediate intake</td>
          </tr>
        </tbody>
      </table>

      {section("Final Thoughts")}
      {paragraph("In Ayurveda, small daily habits make a big difference to your health. Sipping water during meals, rather than before or after, is a simple but powerful way to enhance digestion, maintain dosha balance, and support your overall vitality.")}
      {paragraph("Stay hydrated, stay balanced, and follow Ayurveda for a healthier, happier life.")}
      {paragraph("At Antarnaa Ayurveda, we help you reconnect with ancient wisdom to heal naturally. Explore more Ayurvedic lifestyle tips and digestive health remedies on our blog.")}
    </div>
  );
};


export const AyurvedicSleepBlog = () => {

  const paragraph = (text) => (
    <p style={{ fontSize: '16px', lineHeight: '1.6', marginTop: '1rem' }}>{text}</p>
  );

  const boldparagraph = (text) => (
    <p style={{ fontSize: '16px', lineHeight: '1.6', marginTop: '1rem', fontWeight: 'bold' }}>{text}</p>
  );
  const section = (title) => (
    <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginTop: '2rem' }}>{title}</h2>
  );

  const list = (items) => (
    <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem', listStyleType: 'disc' }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: '16px', marginBottom: '0.5rem' }}>{item}</li>
      ))}
    </ul>
  );

  const orderedList = (items) => (
    <ol style={{ marginTop: '0.5rem', paddingLeft: '1.5rem', listStyleType: 'decimal' }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: '16px', marginBottom: '0.5rem' }}>{item}</li>
      ))}
    </ol>
  );
  

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>

      {paragraph("Feeling tired even after 8 hours of sleep? Struggling to focus? The problem might not just be the number of hours you sleep — it’s when you sleep.")}
      {paragraph("According to Ayurveda, true rest and healing happen only when your sleep cycle is aligned with nature’s rhythm. Modern science, too, confirms the ancient Ayurvedic wisdom.")}

      {section("Sleep Timing Matters: Ayurveda and Science Agree")}
      {paragraph("Both Ayurveda and modern research stress the importance of sleeping between 9 PM and 11 PM. Missing this window disrupts your body’s natural repair processes and increases the risk of:")}
      {list([
        "Heart disease",
        "Diabetes",
        "Obesity",
        "Anxiety and depression"
      ])}
      {paragraph("This is because your circadian rhythm — the body’s internal 24-hour clock — is hardwired to follow nature’s cycles of light and darkness. The brain’s suprachiasmatic nucleus (SCN) regulates this rhythm, signaling when it's time to release melatonin, the \"sleep hormone.\"")}

      {section("The Three Sleep Phases in Ayurveda")}

      {paragraph("Ayurveda divides the night into three dosha-based phases, each affecting your body and mind differently:")}

      {boldparagraph("1. 6 PM – 10 PM: Kapha Time – Prepare for Sleep")}
      {list([
        "Energy: Heavy, slow, and calming",
        "Action: This is the ideal time to slow down, relax, and prepare for bed.",
        "Why important: If you stay active during Kapha time (watching TV, scrolling your phone), you override the natural urge to sleep and make it harder to fall asleep later.",
        "Ayurvedic Tip: Begin winding down by 8:30 PM with light reading, meditation, or gentle yoga."
      ])}

      {boldparagraph("2. 10 PM – 2 AM: Pitta Time – Body Repair and Healing")}
      {list([
        "Energy: Fiery and intense",
        "Action: This phase is when your body cleanses, digests, and repairs tissues.",
        "Why important: If you stay awake during this phase, the body's energy is diverted away from healing towards mental and physical activities — leading to brain inflammation, fatigue, and weakened immunity.",
        "Ayurvedic Tip: Be asleep by 10 PM to allow the body to enter deep healing mode."
      ])}

      {boldparagraph("3. 2 AM – 6 AM: Vata Time – Lightness and Mental Activity")}
      {list([
        "Energy: Light, creative, and mobile",
        "Action: This phase is ideal for dreaming, mental clarity, and spiritual practices.",
        "Why important: If you sleep late, you may wake up feeling unfocused, anxious, and mentally exhausted.",
        "Ayurvedic Tip: Wake up in Brahma muhurta (4:00am to 4:30am) exactly 96 minutes before the sunrise to feel energetic and alert."
      ])}

      {section("The Role of Melatonin in Sleep Quality")}
      {paragraph("Modern science shows that melatonin production naturally begins around 9 PM and peaks by 2 AM. Melatonin helps regulate your sleep-wake cycle, but staying awake past 10 PM disrupts its production — making it harder to fall asleep and stay asleep.")}
      {paragraph("Ayurveda intuitively understood this natural rhythm thousands of years ago.")}

      {section("Quick Ayurvedic Sleep Checklist")}
      {list([
        "✅ Sleep between 9 PM and 10 PM",
        "✅ Wake up around 5:30 AM to 6 AM",
        "✅ Wind down during Kapha hours (6–10 PM)",
        "✅ Avoid heavy meals and screens before bedtime",
        "✅ Meditate or practice gratitude during Vata time (early morning)"
      ])}

      {section("Final Thoughts")}
      {paragraph("Healing, restoration, and mental clarity begin with good sleep. Ayurveda teaches us that by sleeping at the right time, aligned with the natural dosha cycle, we can support our body’s innate intelligence to heal, rejuvenate, and thrive.")}
      {paragraph("If you’re ready to fix your sleep and restore your energy naturally, start by respecting nature's clock — your body will thank you.")}
    </div>
  );
};



