// "Les preuves": old paintings (public domain) shown full screen during the live, and a Wikipedia search per step.
// Every image comes from Wikimedia Commons; credit and licence travel with it.
window.PROOFS = {
  5: [{ img: 'pr_valmiki', fr: "Le sage Valmiki, auteur du Ramayana, parle avec Narada. Première page du Ramayana du Mewar (Udaipur, 1649-1653).", en: "The sage Valmiki, author of the Ramayana, talks with Narada. First page of the Mewar Ramayana (Udaipur, 1649-1653).",
        credit: "Peinture : domaine public · photo : Ms Sarah Welch, CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Ramayana_manuscript,_Mewari_paintings,_Rajasthan,_1653_CE.jpg" }],
  8: [{ img: 'pr_bharata_chitrakoot', fr: "Bharata vient trouver Rama à Chitrakoot pour le supplier de revenir. Peinture du XVIIIe siècle (vers 1740-1750).", en: "Bharata comes to Chitrakoot to beg Rama to return. 18th-century painting (around 1740-1750).",
        credit: "Domaine public · Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Bharata_meets_Rama_in_Chitrakoot.jpg" },
      { img: 'pr_paduka', fr: "Bharata demande les sandales de Rama. Peinture de Balasaheb Pant Pratinidhi, 1916.", en: "Bharata asks for Rama's sandals. Painting by Balasaheb Pant Pratinidhi, 1916.",
        credit: "Domaine public · Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Rama-Bharata-Paduka.jpg" }],
  10: [{ img: 'pr_panchavati', fr: "Rama et Sita installent leur hutte à Panchavati. Ramayana du Mewar, vers 1650 (British Library).", en: "Rama and Sita set up their hut at Panchavati. Mewar Ramayana, around 1650 (British Library).",
        credit: "Domaine public · British Library", page: "https://commons.wikimedia.org/wiki/File:Rama_and_Sita_setting_up_their_hut_in_Panchvati.jpg" }],
  15: [{ img: 'pr_prasravana', fr: "Rama et Lakshmana attendent la fin des pluies sur le mont Prasravana, près de Kishkindha. Ramayana du Mewar, 1653.", en: "Rama and Lakshmana wait out the rains on Mount Prasravana, near Kishkindha. Mewar Ramayana, 1653.",
        credit: "CC0 · British Library, Add. 15296(2)", page: "https://commons.wikimedia.org/wiki/File:Rama_and_Lakshmana_on_mount_Prasravana,_From_the_Mewar_Ramayana.jpg" }],
  16: [{ img: 'pr_sugriva_hanuman', fr: "Sugriva envoie Hanuman et les singes chercher Sita. Peinture indienne ancienne.", en: "Sugriva sends Hanuman and the monkeys to look for Sita. Old Indian painting.",
        credit: "Domaine public · Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Sugriva_Sends_Hanuman_to_Find_Sita,_1981-3-1.jpg" }],
  18: [{ img: 'pr_ashoka', fr: "« Mudrika darshan » : Hanuman montre à Sita l'anneau de Rama, dans le jardin d'Ashoka. Gravure du XXe siècle, M. V. Sharma.", en: "\"Mudrika darshan\": Hanuman shows Sita Rama's ring in the Ashoka garden. 20th-century print, M. V. Sharma.",
        credit: "Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Hanuman_finds_Sita_in_the_ashoka_grove,_and_shows_her_Rama%27s_ring.jpg" }],
  21: [{ img: 'pr_pont', fr: "Les singes et les ours construisent le pont vers Lanka. Peinture du Kangra (Himachal Pradesh).", en: "The monkeys and bears build the bridge to Lanka. Kangra painting (Himachal Pradesh).",
        credit: "Domaine public · Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:The_Monkeys_and_Bears_Build_a_Bridge_to_Lanka.jpg" }],
  23: [{ img: 'pr_bataille_lanka', fr: "La bataille de Lanka, par Sahib Din. Ramayana du Mewar, Udaipur, 1649-1653.", en: "The battle of Lanka, by Sahib Din. Mewar Ramayana, Udaipur, 1649-1653.",
         credit: "Domaine public · British Library", page: "https://commons.wikimedia.org/wiki/File:Battle_at_Lanka,_Ramayana,_Udaipur,_1649-53.jpg" },
       { img: 'pr_angada', fr: "Angada, prince des singes, frappe le démon Narantaka. Manuscrit illustré du Ramayana.", en: "Angada, the monkey prince, strikes the demon Narantaka. Illustrated Ramayana manuscript.",
         credit: "Domaine public · Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Angada_smites_the_demon_Narantaka.jpg" },
       { img: 'pr_bataille_1790', fr: "Une scène de bataille d'un manuscrit du Ramayana, vers 1790.", en: "A battle scene from a Ramayana manuscript, around 1790.",
         credit: "Domaine public · Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:A_battle_scene_from_a_manuscript_of_the_Ramayana.jpg" }],
  24: [{ img: 'pr_char', fr: "Le char céleste Pushpaka ramène Rama au-dessus de l'océan et du pont. Collines du Pendjab, XVIIIe siècle (San Diego Museum of Art).", en: "The celestial chariot Pushpaka carries Rama home over the ocean and the bridge. Punjab Hills, 18th century (San Diego Museum of Art).",
        credit: "Domaine public · San Diego Museum of Art", page: "https://commons.wikimedia.org/wiki/File:The_Celestial_Chariot_(6124515635).jpg" },
      { img: 'pr_ramapanchayan', fr: "Rama couronné, avec Sita, ses trois frères et Hanuman. Lithographie de Raja Ravi Varma.", en: "Rama crowned, with Sita, his three brothers and Hanuman. Lithograph by Raja Ravi Varma.",
        credit: "Domaine public · Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Ramapanchayan,_Raja_Ravi_Varma_(Lithograph).jpg" }],
};
// what to look up on Wikipedia for each step (search link, in the live's language)
window.WIKI = { 5: 'Ayodhya', 6: 'Shringverpur', 7: 'Triveni Sangam', 8: 'Chitrakoot', 9: 'Dandakaranya', 10: 'Panchavati', 11: 'Maricha', 12: 'Jatayu', 13: 'Shabari',
  14: 'Rishyamukha', 15: 'Vali (Ramayana)', 16: 'Sampati', 17: 'Hanuman', 18: 'Ashok Vatika', 19: 'Lanka', 20: 'Vibhishana', 21: 'Rama Setu', 22: 'Ramanathaswamy Temple',
  23: 'Ravana', 24: 'Diwali' };
// ---- added steps (bala_content) ----
Object.assign(WIKI, {"1": "Rama Navami", "2": "Vishvamitra", "3": "Janakpur", "4": "Parashurama"});
// ---- added steps (uttara_content) ----
Object.assign(WIKI, {"25": "Ram Rajya", "26": "Lava et Kusha", "27": "Naimisharanya", "28": "Sarayu"});
