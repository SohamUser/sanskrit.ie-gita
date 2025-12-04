export const USE_MOCK = true;

// small mock generator: returns several shloks for a given chapter
export async function fetchChapterList() {
  // return 18 chapters meta
  return Array.from({ length: 18 }, (_, i) => ({ id: i + 1, title: `Chapter ${i + 1}` }));
}

export async function fetchChapterVerses(chap: number) {
  if (USE_MOCK) {
    const data = [];
    for (let i = 1; i <= Math.min(12, 6 + (chap % 6)); i++) {
      data.push({
        shlok_no: i,
        lyrics: `
<div style="text-align:center; line-height:1.6; font-family: 'Georgia', serif; padding: 0 1rem;">
  <!-- Sanskrit lines -->
  <p style="margin:0 0.35rem; font-size:1.05rem;">
    <span style="color:#0b6b6b">धृतराष्ट्र उवाच</span>
    <span style="color:#d6336c">[1]</span>
    <span style="color:#0b6b6b">– सा॒ञ्जय उवाच</span>
  </p>

  <p style="margin:0.4rem 0; font-weight:600; color:#1f7ea1;">
    <span>धर्मक्षेत्रे </span><span style="color:#d1495b">कुरुक्षेत्रे</span><span> समवेता </span><span style="color:#0b6b6b">युयुत्सवः ।</span>
  </p>

  <!-- transliteration -->
  <p style="margin:0.6rem 0; color:#0b735b; font-style:normal;">
    <em>dhṛtarāṣṭra uvāca</em>
  </p>

  <p style="margin:0.4rem 0; color:#0b6b6b; font-size:0.98rem;">
    <em><span style="color:#d1495b">dharmakṣetre</span> <span style="color:#0b6b6b">kurukṣetre</span> - <span style="color:#0b735b">samavetā</span> <span style="color:#1f7ea1">yuyutsavaḥ</span></em>
  </p>

  <!-- transliteration + numbering -->
  <p style="margin:0.6rem 0; color:#0b6b6b; font-weight:600;">
    <em>māmakāḥ pāṇḍavāś caiva - kim akurvata sañjaya. <span style="color:#9b5de5">1.1</span></em>
  </p>

  <!-- short italic gloss -->
  <p style="margin:1rem 0; color:#6b3b00; font-style:italic;">
    <em>Dhṛtarāṣṭra, the blind king, spoke:</em>
  </p>

  <!-- coloured English translation (key words highlighted) -->
  <p style="margin:0.6rem 0 1.2rem 0; color:#0f2437; font-size:1rem;">
    <em style="color:#d1495b">'Sañjaya,</em> <span style="color:#0b735b">what</span> <span style="color:#1f7ea1">happened</span> <span style="color:#f08a24">when</span> <span style="color:#0b6b6b">the Pāṇḍavas</span> <span style="color:#d1495b">and</span> <span style="color:#1f7ea1">my clan</span> <span style="color:#0b6b6b">were assembled</span> <span style="color:#f08a24">at Kurukṣetra</span> <span style="color:#0b735b">on the field of reckoning,</span> <span style="color:#d1495b">eager for battle?'</span></em>
  </p>

  <!-- small explanatory footnote -->
  <p style="margin:1.25rem 0 0 0; text-align:left; color:#2b2b2b; font-size:0.9rem; max-width:900px; margin-left:auto; margin-right:auto;">
    <strong style="color:#0b6b6b">[1] </strong>
    Dhṛtarāṣṭra is the blind king whose son Duryodhana caused the war. They — the Kauravas — are on the opposing side to the Pāṇḍavas with Arjuna in charge, who is about to have a conversation with Lord Kṛṣṇa before the battle starts.
  </p>
</div>
`
        ,
        music: `/audio/mock-${((i + chap) % 3) + 1}.mp3`
      });
    }
    return { message: 'Success', data };
  }

  const res = await fetch(`/api/geeta.php?q=${chap}`);
  return await res.json();
}
