const end = {
    "ru": (single, apple) => `\n\nПосле того, как вы просмотрели ${single ? 'карту' : 'карты'} нажмите на ${apple ? 'слово “Закрыть”' : 'крестик'} вверху, чтобы вернуться`,
    "en": (single, apple) => `\n\nAfter you have viewed ${single ? 'the card' : 'the cards'}, click on ${apple ? 'the word "Close"' : 'the cross'} at the top to return.`,
    "de": (single, apple) => `\n\nNachdem Sie ${single ? "die Karte" : "die Karten"} angesehen haben, klicken Sie auf ${apple ? "das Wort „Schließen“" : "das Kreuz"} oben, um zurückzukehren.`,
    "sp": (single, apple) => `\n\nDespués de haber visto ${single ? 'la carta' : 'las cartas'}, haga clic en ${apple ? "la palabra “Cerrar”" : "el cruce"} en la parte superior para volver.`,
    "uk": (single, apple) => `\n\nПісля того, як ви переглянули ${single ? "карту" : "карти"}, натисніть на ${apple ? "слово “Закрити”" : "крестик"} зверху, щоб повернутися.`
}