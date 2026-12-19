export const ARTICLE_BACKUPS_BATCH_2_EN: Record<string, string> = {
  "quando-o-corpo-para-a-mente-voa": `Did you complain today because your mouse felt a bit sluggish or your trackpad froze? For **Christopher Hills**, an Apple-certified video editor with cerebral palsy and quadriplegia, the concept of a "mouse" doesn't exist. He edits professional 4K videos controlling the entire interface with head taps on a single switch (Switch Control).

For **Becky Tyler**, a British digital artist who paints intricate artworks using only eye movement (Eye Gaze), a "click" is an act of extreme ocular precision.

And for **Diego Mateus**, a quadriplegic Brazilian gamer, winning an online match depends on blowing into a tube (Quadstick) at the exact right moment.

These people are not "limited" by their disability. Assistive technology has already solved the input side. What limits them, more often than not, is **our software**.

### The Real Blocker: Hostile Design

When software isn't designed with severe motor disabilities in mind, it creates invisible barriers for people who rely on *Switch Control*, *Eye Tracking*, or voice.

1. **The Runaway Button (Eye Tracking):** For Becky to paint, she has to hold her gaze on a single point for a few milliseconds (Dwell Time). If a button is too small (smaller than 44px) or packed tightly against another, her gaze "jitters" and clicks the wrong spot. The software deletes her artwork not because of her mistake, but because of our design flaw.
2. **The Dead-End Maze (Switch Control):** Christopher navigates via scanning (the system highlights item by item sequentially). If a modal (pop-up) opens and keyboard focus isn't automatically moved inside it, he gets trapped in the background, staring at the modal with no way to close it. That is a **Keyboard Trap**.
3. **The Deaf Command (Voice Control):** If Diego says "Click Play" and the button in the code is named btn_start_game_v2, the voice command fails. The visible label must match the accessible name (WCAG 2.5.3).

### Hope Comes from the Next Generation

The good news is that the next generation of developers figured this out long before us seniors did.

Just look at projects like the **"AI Smart Glasses"** (developed by students at **ETEC Lauro Gomes**, in the ABC Paulista region of Brazil) or the voice-controlled drones showcased at **FEBRACE 2025**. Sixteen- and seventeen-year-old students aren't just "coding." They are building multimodal interfaces (voice, gesture, gaze) natively.

They don't see accessibility as "technical backlog." They see it as the only logical way to build technology.

### The real limit isn't the body. It's the code.

As QAs, we have a duty to test beyond the "Happy Path" of a user with perfect motor coordination.

Next time you validate a screen, ask yourself: *"If I couldn't use my hands right now, could I close this modal?"*

If the answer is no, the failure isn't on the person using it. It's on the people who built it. Don't be the creator of the barrier.

### References and Inspirations

To see how these technologies work in practice (and how to test for them), I strongly recommend exploring:

1. **Christopher Hills (YouTube):** His channel is a masterclass on *Switch Control*. Watch the video *"Editing with Switch Control"* to understand the complexity of scanning navigation.
2. **@eyegazegirl (Becky Tyler):** Artist, gamer, and Computing student at the *University of Dundee*. Living with cerebral palsy, she uses *Eye Gaze* for everything: from painting works exhibited in museums to playing *Minecraft* and *The Sims* on Twitch. She is living proof that, with the right interface (and hardware like *Tobii Dynavox*), there are no limits.
3. **Diego Mateus:** Brazilian gamer from Criciúma (SC). After becoming quadriplegic, he became a professional Tibia streamer. He uses an adapted mouse where he controls the cursor with his chin and clicks with his cheek (in addition to using a Quadstick). Read the story: [G1 article about Diego Mateus](https://g1.globo.com/sc/santa-catarina/noticia/2021/12/15/gamer-tetraplegico-de-sc-supera-acidente-e-faz-sucesso-transmitindo-jogos-online.ghtml).
4. **Projeto Occhio (ETEC Lauro Gomes):** Students from São Bernardo do Campo built AI-powered glasses to describe the world to blind people. Finalists at *Solve for Tomorrow* and featured at *Web Summit Rio*. Proof that the next wave of talent is coming in strong. Check out [Projeto Occhio](https://projeto-occhio.com.br/HTML/HOME.html).
5. **WCAG 2.2:** Success Criteria 2.5.5 (Target Size) and 2.5.3 (Label in Name).`,

  "autismo-feminino-bug-do-masking": `Today is International Women's Day. Usually, we use this date to talk about leadership, pay equity, and representation. Today, however, I want to invite the QA and Product community to look at a specific — and often invisible — group on the spectrum: **autistic women.**

For decades, autism was believed to be a "male" condition. In 2026, we know that was diagnostic bias. Autistic women have always been here, but many of them developed a survival skill called **Masking** (or Social Camouflaging).

And this is where software design fails them.

### What Is Digital Masking?

*Masking* is the conscious cognitive effort to suppress autistic traits and imitate neurotypical behaviors. For an autistic woman, a casual conversation isn't automatic; it's a script executed manually.

This consumes an enormous amount of mental energy ("Social Battery").

When we bring this into software, we discover that **"Social-First" apps are hostile by design** for this profile. An app that forces interactions, unnecessarily displays an "Online" status, or gamifies socialization forces the user to keep the "mask" on even in the digital world. The result? Exhaustion and product abandonment.

### How the Female Phenotype Differs in UX

Recent studies show that while male autism tends to lean toward systematization, female autism (due to forced social conditioning) often presents **hypervigilance about how others perceive them**.

This creates specific usability barriers:

1. **Performance Anxiety:** "If I take too long to reply, will the app show that I read the message?"
2. **Fear of Accidental Exposure:** "If I click this button, will it share this to my feed without warning?"

### How to Test for the Female Phenotype?

If we want inclusive software, we need to test the **Psychological Safety** of the interface. Here are 3 essential tests:

**1. The "Clarity of Consequence" Test**

For an autistic woman who is *masking*, making a social faux pas is a constant fear.

- **The Defect:** Ambiguous buttons. Icons that don't make clear whether an action is PUBLIC or PRIVATE.
- **The Test:** Before any click that triggers a social interaction, does the system explicitly state the outcome? (e.g., *"This will be posted only to your friends"* vs. a generic share icon).

**2. The "Ghost Mode" Test**

Does the software allow the user to take the mask off and rest?

- **The Defect:** Apps that show "Typing...", "Last seen", or "Online" with no option to turn them off.
- **The Test:** Verify whether granular privacy settings exist. The user should have the right to consume content without being watched. Invisibility is an accessibility feature.

**3. Sensory Interruption Validation**

Many autistic women experience sensory comorbidities (photosensitivity, heightened hearing).

- **The Defect:** Autoplaying videos with sound turned on or flashing notifications.
- **The Test:** Does the app strictly respect the operating system's "Do Not Disturb" setting? Is Dark Mode genuinely accessible (proper contrast), or just washed-out dark gray?

### Caring for the experience

Accessibility on Women's Day means recognizing that the female experience is not monolithic. For an autistic woman, quality software is software that lets her engage with the world — while also giving her the safety to finally take off the mask and rest.

Shall we build kinder products?`,

  "dark-patterns-bug-etico": `Have you ever tried to cancel a subscription and felt like the button had vanished? Or gone to buy a plane ticket only to be greeted by a fake countdown timer screaming "OFFER ENDS IN 5 MINUTES"?

That isn't bad design. That is a **Dark Pattern**. These are interfaces carefully engineered to trick the human brain, exploiting our cognitive biases to push us into actions we don't want to take.

**Why is this a QA problem?** Historically, QA validates whether a feature matches the "requirements." But what happens when the requirement itself is malicious? If the spec says: *"The cancel button should be light gray on a white background (nearly invisible)"*, technically the code is right. Ethically, the product is broken.

**The 3 Types of Ethical Bugs We Must Hunt Down:**

1. **The "Roach Motel":** A flow where getting in is effortless (e.g., subscribing to Premium), but getting out is nearly impossible (e.g., having to call a toll-free number). *QA Test:* Time "Onboarding" vs. "Offboarding." If leaving takes 10x longer than joining, file a ticket.
2. **Confirmshaming:** The pop-up that says: *"No, I don't want to save money, I'd rather stay broke"* instead of simply *"No, thanks."* *QA Test:* This violates the heuristic of "Respect for the User." Report it as a UX Writing defect.
3. **Fake Urgency:** Messages like *"Only 2 items left!"* randomly generated by a script with no connection to actual inventory. *QA Test:* Verify whether the message reflects the real database. If it's a hardcoded number meant to fabricate pressure, it's an integrity bug.

### QA keeping an eye on ethical bugs

In 2026, with digital regulations tightening, Dark Patterns have stopped being a "growth hack" and turned into a "legal liability." QA is the guardian of quality — and there is no quality without ethics. Part of our job is raising our hand and saying: *"This isn't a code bug, it's a character bug."*`,

  "novo-qa-era-da-ia": `Why your tolerance for human error doesn't apply to algorithms (and how to test for it).

In my last article, I discussed **Algorithm Aversion**, the psychological phenomenon that makes us forgive a human colleague's mistake, yet "cancel" an AI after a single failure. Today, I want to bring that discussion to our shop floor: **how does this change my job and yours as QAs?**

If users don't tolerate mistakes from machines, our role stops being purely technical (finding bugs) and becomes strategic (ensuring trust). We are no longer just validating whether software works — we are validating whether it is **trustworthy**.

### The Death of "Pass/Fail"

Traditionally, our work is deterministic.

- **Input:** Login with the correct password.
- **Expected Output:** Access granted.
- **Result:** Passed ✅.

With Generative AI and probabilistic models, that logic breaks down. The exact same prompt can produce different answers at different times. How do you open a bug ticket for "the tone of the response felt a bit rude"?

That's where the first mindset shift happens: we move from binary verification to **risk and behavior evaluation**. The new QA doesn't just hunt for code errors, but for character flaws in the model.

### QA as the Architect of Trust

Studies from *The Decision Lab* and *Harvard Business Review* show that trust in algorithms is fragile. A blatant AI mistake (such as a hallucination in financial data) can destroy an entire product's reputation in a way a human error rarely does with the same intensity.

Therefore, modern QA needs to operate on three new battlefronts to uphold that trust:

### 1. Bias and Fairness Testing

It's not enough for the system to work; it has to be fair. If your application favors one demographic group over another, that isn't just a "bug" — it's a reputational and legal risk.

- **In practice:** Build test datasets that represent real-world diversity (gender, ethnicity, dialects) and verify that model performance stays consistent across all of them.
- **Technical Reference:** The **ISO/IEC 25059** standard (Quality Model for AI Systems) already includes "freedom from bias" as a quality sub-characteristic.

### 2. Robustness Testing

Users will try to trick your system. They will inject malicious prompts and try to make the chatbot say things it shouldn't.

- **In practice:** "Red Teaming." Play the villain. Use *prompt injection* techniques to see whether the AI holds its safety guardrails. If it fails, user trust (and company credibility) drops to zero.

### 3. Observability and Drift

Unlike traditional software, an AI model "ages." The world changes, data changes, and the AI can start hallucinating or losing accuracy (known as *Concept Drift*).

- **In practice:** QA's job doesn't end at deployment. We need to monitor production metrics. QA should define the alerts: "If response confidence drops below 80%, I want to be notified."

### The Necessary Evolution

The fear that AI will replace QA is unfounded once you look at the complexity of the problem. AI can generate test code, sure, but it lacks the critical judgment to understand **Algorithm Aversion**. It doesn't know that one specific mistake could cost the customer's trust.

You, the human, do.

We stop being just the "annoying" people who block deploys and become **Architects of Trust**. We are the ones who say: "This model is technically accurate, but ethically questionable. It's not going live."

And believe me: in this new world, that is the most valuable validation there is.

### References and Further Reading

1. **Dietvorst, B. J., et al. (2015).** *"Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err"*. (The foundational study on why we forgive humans and not AIs).
2. **ISO/IEC 25059:** *Software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Quality model for AI systems*. (The technical standard every senior QA should know).
3. **ISTQB CT-AI Syllabus:** The official AI testing curriculum defining categories such as "bias", "autonomy", and "evolution" as testing criteria.
4. **Harvard Business Review:** *"The Psychology of Trust in AI"*.`,

  "carga-cognitiva-bug-invisivel": `Have you ever tested a screen where everything worked technically — buttons clickable, data saving — yet using the system still felt... exhausting?

There is a serious defect that never shows up in error logs: **Cognitive Overload**.

**What is it?** In psychology, we have **Miller's Law**, which suggests our brain can only process around 7 pieces of information at a time. When an interface throws 20 options, pop-ups, and blocks of text in the user's face, their mental "RAM" maxes out.

The result? Tech anxiety and abandonment. The user doesn't give up because the software crashed, but because their brain "froze."

### The New Role of QA

We are great at reporting 500 Errors. But are we reporting Unnecessary Complexity?

For 2026, the UX trend is "Radical Simplicity." As QAs, we need to start filing tickets whenever an interface demands excessive mental effort.

### 3 Quick Cognitive Load Tests

1. **The Rule of 7:** Count how many primary elements (buttons, menus, banners) are competing for attention on the screen. More than 7? That's a design "Code Smell."
2. **The "Squint" Test:** If you look at the screen with your eyes half-closed, is the main action still obvious? If everything blurs into a gray smear with no clear focal point, the user will get lost.
3. **Vampire Forms:** Is the form asking for data the system doesn't need *right now*? Every extra field increases the likelihood of drop-off (Churn).

### Use your intuition to your advantage

Bug-free software that is hard to understand is still defective software. Let's make a deal: next time you feel confused while testing a screen, don't brush off that feeling. That is a bug. Report it!`,

  "arquiteto-da-confianca": `In the last post on **QAlém do Código**, I talked about "Algorithm Aversion": the fact that users lose trust in AI much faster than they do in humans.

If users don't forgive machine mistakes, who protects the product? This is where the game changes for us QAs.

The role of QA in the AI era shifts from purely technical ("does the code work?") to strategic ("does the system inspire confidence?"). QA becomes the **Architect of Trust**.

Finding NullPointerExceptions is no longer enough. We need to test the psychology of interaction. How?

**1. Consistency Testing:** Does the AI suffer from "mood swings"? If I ask the same thing three times in slightly different ways, does the answer stay coherent? If the AI contradicts itself, user trust shatters.

**2. Transparency and Uncertainty Testing:** Does the system admit when it doesn't know? Paradoxically, an AI that says *"I'm not sure about that information"* builds MORE trust than one that fabricates an answer (hallucination). QA needs to validate that honesty "guardrails" are working properly.

**3. Bias Validation:** Is the algorithm reproducing prejudices or favoring a specific group? That isn't just a social issue — it's a quality defect that destroys brand reputation.

### The QA Revolution Has Begun!

We are entering an era where "Quality" means "Trustworthiness." The code can be spotless, but if the AI hallucinates on the very first interaction, it's game over.

What about you, QA? Have you started adapting your test scenarios for the AI world, or are you still focused solely on traditional functional testing? Let's talk in the comments!`,
};
