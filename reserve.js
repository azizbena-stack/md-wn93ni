// Réserve de comptes cibles pour Assistance Instagram (@azizbena_music_, house / afro house, Sud de la France).
// L'app y pioche toute seule quand la liste du jour n'a pas ses 30 comptes.
// Complétée chaque jour par la tâche programmée « assistance-instagram-reserve ».
// Format : JSON pur après « window.RESERVE = » : { "groupe": ["compte", ...] }, comptes sans @, en minuscules.
window.RESERVE = {
  "Artistes afro house": ["keinemusikcrue", "realblackcoffee", "hugelthug", "themba", "dacaposa", "pablofierromusic"],
  "Scène Nîmes et Gard": ["blackaccord_music", "wayofhouse", "leselectrosduzes", "costieresmusicales", "lareserve30", "prole_nimes", "levictorhugo", "barberousse_nimes", "lesenfantsdenim"],
  "Montpellier": ["antirouillemtp", "rockstore_mtp", "laduneclub34"],
  "Clubs et festivals du Sud": ["esclaveavignon", "lastationchateaurenard", "danceteria_marseille", "marsatac", "plageselectro", "thesolarfestival", "apero.techno", "highclubnice", "sunset_cafe_aix", "ausondesguitaresaix", "fiestamarseille", "pop_club_marseille", "la_palmeraie_marseille", "sportbeach13", "speakeasyperpignan", "le_bikini_toulouse", "interference_toulouse", "lechaletdesamis.marseille"]
};
