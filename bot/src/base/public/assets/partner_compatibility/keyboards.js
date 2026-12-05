function partnerCompatibilityKeyboard(lang) {
    switch (lang) {
        case "ru": return [
            [
                {text: "Купить продукт", data: "buy_product"}
            ],
            [
                {text: "Получить партнерский прогноз на месяц", data: "partner_forecast_month"}
            ],
            [
                {text: "Вернуться назад", data: "go_back"}
            ]
        ]

        case "en": return [
            [
                {text: "Buy product", data: "buy_product"}
            ],
            [
                {text: "Get partner forecast for the month", data: "partner_forecast_month"}
            ],
            [
                {text: "Go back", data: "go_back"}
            ]
        ]

        case "de": return [
            [
                {text: "Produkt kaufen", data: "buy_product"}
            ],
            [
                {text: "Partnerprognose für den Monat erhalten", data: "partner_forecast_month"}
            ],
            [
                {text: "Zurück", data: "go_back"}
            ]
        ]

        case "sp": return [
            [
                {text: "Comprar producto", data: "buy_product"}
            ],
            [
                {text: "Obtener pronóstico de pareja para el mes", data: "partner_forecast_month"}
            ],
            [
                {text: "Regresar", data: "go_back"}
            ]
        ]

        case "uk": return [
            [
                {text: "Купити продукт", data: "buy_product"}
            ],
            [
                {text: "Отримати партнерський прогноз на місяць", data: "partner_forecast_month"}
            ],
            [
                {text: "Повернутись назад", data: "go_back"}
            ]
        ]

        default: return [
            [
                {text: "Купить продукт", data: "buy_product"}
            ],
            [
                {text: "Получить партнерский прогноз на месяц", data: "partner_forecast_month"}
            ],
            [
                {text: "Вернуться назад", data: "go_back"}
            ]
        ]
    }
}