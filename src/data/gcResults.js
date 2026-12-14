// General Championship results for R.P. Hall. VERIFIED DATA.
//
// Source: the IIT Kharagpur Technology Students' Gymkhana's own published
// results at https://gymkhana.iitkgp.ac.in/results/gc -- taken from the data
// committed in github.com/tsg-iitkgp/tsg-frontend, at
// src/views/Results/data/GCdata.js, on 2026-12-14.
//
// Covers 2016-17 to 2025-26. Two limits worth keeping in mind:
//
//   * The Gymkhana records no Sports results for 2023-24, so that year is
//     thin. These counts are a floor, not a complete history.
//   * Illumination and Rangoli appear NOWHERE in the Gymkhana's GC data --
//     they are judged separately at Diwali. Any figures for those must come
//     from the hall's own records and are deliberately absent here.
//
// Regenerate rather than hand-edit: re-run the extraction against the source
// repo when the Gymkhana publishes a new session.

export const GC_SOURCE = {
  url: 'https://gymkhana.iitkgp.ac.in/results/gc',
  covers: '2016-17 to 2025-26',
  retrieved: '2026-12-14',
}

// Overall championship placings, oldest first.
export const GC_STANDINGS = [
  {
    "year": "2017-18",
    "vertical": "Technology",
    "place": "Third"
  },
  {
    "year": "2018-19",
    "vertical": "Sports & Games",
    "place": "Third"
  },
  {
    "year": "2018-19",
    "vertical": "Technology",
    "place": "Champions"
  },
  {
    "year": "2018-19",
    "vertical": "Social & Cultural",
    "place": "Champions"
  },
  {
    "year": "2022-23",
    "vertical": "Sports & Games",
    "place": "Champions"
  },
  {
    "year": "2024-25",
    "vertical": "Sports & Games",
    "place": "Champions"
  },
  {
    "year": "2025-26",
    "vertical": "Sports & Games",
    "place": "Runners-up"
  },
  {
    "year": "2025-26",
    "vertical": "Social & Cultural",
    "place": "Champions"
  }
]

// Medals in individual events. Standings rows are excluded, so winning a
// championship is not also counted as a gold.
export const GC_MEDALS = {
  "Sports & Games": {
    "gold": 16,
    "silver": 11,
    "bronze": 16
  },
  "Technology": {
    "gold": 6,
    "silver": 11,
    "bronze": 3
  },
  "Social & Cultural": {
    "gold": 21,
    "silver": 25,
    "bronze": 14
  }
}

// Per-session detail for the Our Legacy timeline, most recent first.
export const GC_HISTORY = [
  {
    "id": "gc-2025-26",
    "year": "2025-26",
    "result": "Sports & Games Runners-up · Social & Cultural Champions",
    "position": null,
    "podiums": [
      {
        "event": "Swimming",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Badminton",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Basketball",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Football",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Hockey",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Lawn Tennis",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Powerlifting",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Squash",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Volleyball",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Weightlifting",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Hamo",
        "position": "3rd",
        "vertical": "Technology"
      },
      {
        "event": "Street Play",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Duet Dance",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Western Instrumentals",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Eastern Vocals",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Groups",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Painting",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Sketching",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Asian Parliamentary Debate",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Scrabble",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Shortfilm Making",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Photostory",
        "position": "2nd",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [
      "Swimming — Third",
      "Badminton — Runners-up",
      "Basketball — Third",
      "Football — Champions",
      "Hockey — Champions",
      "Lawn Tennis — Third",
      "Powerlifting — Runners-up",
      "Squash — Runners-up",
      "Volleyball — Champions",
      "Weightlifting — Third"
    ],
    "cultural": [
      "Street Play — Runners-up",
      "Duet Dance — Champions",
      "Western Instrumentals — Runners-up",
      "Eastern Vocals — Runners-up",
      "Groups — Runners-up",
      "Painting — Runners-up",
      "Sketching — Runners-up",
      "Asian Parliamentary Debate — Third",
      "Scrabble — Runners-up",
      "Shortfilm Making — Champions",
      "Photostory — Runners-up"
    ],
    "technical": [
      "Hamo — Third"
    ]
  },
  {
    "id": "gc-2024-25",
    "year": "2024-25",
    "result": "Sports & Games Champions",
    "position": "1st",
    "podiums": [
      {
        "event": "Athletics",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Badminton",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Basketball",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Weightlifting",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Table Tennis",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Tennis",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Powerlifting",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Yoga",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Chess",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Bridge",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "English Elocution",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Sketching",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Debate",
        "position": "3rd",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [
      "Athletics — Runners-up",
      "Badminton — Champions",
      "Basketball — Champions",
      "Weightlifting — Runners-up",
      "Table Tennis — Champions",
      "Tennis — Champions",
      "Powerlifting — Runners-up",
      "Yoga — Third",
      "Chess — Third",
      "Bridge — Third"
    ],
    "cultural": [
      "English Elocution — Champions",
      "Sketching — Champions",
      "Debate — Third"
    ],
    "technical": []
  },
  {
    "id": "gc-2023-24",
    "year": "2023-24",
    "result": "3 podiums",
    "position": null,
    "podiums": [
      {
        "event": "Sketching",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Eastern Vocals",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "General Quiz",
        "position": "1st",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [],
    "cultural": [
      "Sketching — Champions",
      "Eastern Vocals — Runners-up",
      "General Quiz — Champions"
    ],
    "technical": []
  },
  {
    "id": "gc-2022-23",
    "year": "2022-23",
    "result": "Sports & Games Champions",
    "position": "1st",
    "podiums": [
      {
        "event": "Athletics",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Swimming",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Badminton",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Basketball",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Cricket",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Football",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Weightlifting",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Hockey",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Volleyball",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Squash",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Waterpolo",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Bridge",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "OpenSoft",
        "position": "1st",
        "vertical": "Technology"
      },
      {
        "event": "Case Study",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "Data Analytics",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "ChemQuest",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "Ad Design",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "Eastern Vocals",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Eastern Instrumentals",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Western Instrumentals",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Groups",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Sketching",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Cartooning",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Cartooning from Awaaz",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Thermocol and Clay Modelling",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Debate",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Hindi Elocution",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Ad Design",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "General Quiz",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Choreography",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Street Play",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "What's the Good Word",
        "position": "2nd",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [
      "Athletics — Champions",
      "Swimming — Runners-up",
      "Badminton — Runners-up",
      "Basketball — Runners-up",
      "Cricket — Champions",
      "Football — Champions",
      "Weightlifting — Champions",
      "Hockey — Runners-up",
      "Volleyball — Third",
      "Squash — Champions",
      "Waterpolo — Third",
      "Bridge — Champions"
    ],
    "cultural": [
      "Eastern Vocals — Champions",
      "Eastern Instrumentals — Runners-up",
      "Western Instrumentals — Third",
      "Groups — Runners-up",
      "Sketching — Champions",
      "Cartooning — Runners-up",
      "Cartooning from Awaaz — Third",
      "Thermocol and Clay Modelling — Runners-up",
      "Debate — Champions",
      "Hindi Elocution — Runners-up",
      "Ad Design — Runners-up",
      "General Quiz — Third",
      "Choreography — Champions",
      "Street Play — Champions",
      "What's the Good Word — Runners-up"
    ],
    "technical": [
      "OpenSoft — Champions",
      "Case Study — Runners-up",
      "Data Analytics — Runners-up",
      "ChemQuest — Runners-up",
      "Ad Design — Runners-up"
    ]
  },
  {
    "id": "gc-2021-22",
    "year": "2021-22",
    "result": "12 podiums",
    "position": null,
    "podiums": [
      {
        "event": "Athletics(Sr)",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Badminton",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Weightlifting",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Hockey",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Lawn Tennis",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Volleyball",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "OpenSoft",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "Choreography",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Eastern Instrumentals",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Western Instrumentals",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Sketching",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Groups",
        "position": "1st",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [
      "Athletics(Sr) — Third",
      "Badminton — Third",
      "Weightlifting — Third",
      "Hockey — Champions",
      "Lawn Tennis — Champions",
      "Volleyball — Third"
    ],
    "cultural": [
      "Choreography — Champions",
      "Eastern Instrumentals — Third",
      "Western Instrumentals — Champions",
      "Sketching — Third",
      "Groups — Champions"
    ],
    "technical": [
      "OpenSoft — Runners-up"
    ]
  },
  {
    "id": "gc-2019-20",
    "year": "2019-20",
    "result": "4 podiums",
    "position": null,
    "podiums": [
      {
        "event": "Data Analytics",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "Eastern Instrumentals",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Debate",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Groups",
        "position": "1st",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [],
    "cultural": [
      "Eastern Instrumentals — Third",
      "Debate — Champions",
      "Groups — Champions"
    ],
    "technical": [
      "Data Analytics — Runners-up"
    ]
  },
  {
    "id": "gc-2018-19",
    "year": "2018-19",
    "result": "Sports & Games Third · Technology Champions · Social & Cultural Champions",
    "position": null,
    "podiums": [
      {
        "event": "Athletics",
        "position": "1st",
        "vertical": "Sports & Games"
      },
      {
        "event": "Badminton",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Football",
        "position": "2nd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Tennis",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Volleyball",
        "position": "3rd",
        "vertical": "Sports & Games"
      },
      {
        "event": "Product Design",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "Hardware Modelling",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "ChemQuest",
        "position": "1st",
        "vertical": "Technology"
      },
      {
        "event": "Maths Olympiad",
        "position": "1st",
        "vertical": "Technology"
      },
      {
        "event": "Tech Quiz",
        "position": "1st",
        "vertical": "Technology"
      },
      {
        "event": "Eastern Instrumentals",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Western Instrumentals",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Groups",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Sketching",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Cartooning",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Painting",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Quiz",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Stage Play",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Choreography",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Street Play",
        "position": "1st",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Dramatics Cup",
        "position": "1st",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [
      "Athletics — Champions",
      "Badminton — Third",
      "Football — Runners-up",
      "Tennis — Third",
      "Volleyball — Third"
    ],
    "cultural": [
      "Eastern Instrumentals — Champions",
      "Western Instrumentals — Champions",
      "Groups — Champions",
      "Sketching — Runners-up",
      "Cartooning — Runners-up",
      "Painting — Third",
      "Quiz — Runners-up",
      "Stage Play — Runners-up",
      "Choreography — Runners-up",
      "Street Play — Champions",
      "Dramatics Cup — Champions"
    ],
    "technical": [
      "Product Design — Runners-up",
      "Hardware Modelling — Runners-up",
      "ChemQuest — Champions",
      "Maths Olympiad — Champions",
      "Tech Quiz — Champions"
    ]
  },
  {
    "id": "gc-2017-18",
    "year": "2017-18",
    "result": "Technology Third",
    "position": "3rd",
    "podiums": [
      {
        "event": "Data Analytics",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "Hardware Modelling",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "ChemQuest",
        "position": "2nd",
        "vertical": "Technology"
      },
      {
        "event": "Tech Quiz",
        "position": "1st",
        "vertical": "Technology"
      },
      {
        "event": "BizQuiz",
        "position": "3rd",
        "vertical": "Technology"
      },
      {
        "event": "Ad Design",
        "position": "1st",
        "vertical": "Technology"
      },
      {
        "event": "Eastern Instrumentals",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Sketching",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Cartooning",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Postering",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Hindi Dramatics",
        "position": "3rd",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [],
    "cultural": [
      "Eastern Instrumentals — Runners-up",
      "Sketching — Runners-up",
      "Cartooning — Third",
      "Postering — Runners-up",
      "Hindi Dramatics — Third"
    ],
    "technical": [
      "Data Analytics — Runners-up",
      "Hardware Modelling — Runners-up",
      "ChemQuest — Runners-up",
      "Tech Quiz — Champions",
      "BizQuiz — Third",
      "Ad Design — Champions"
    ]
  },
  {
    "id": "gc-2016-17",
    "year": "2016-17",
    "result": "5 podiums",
    "position": null,
    "podiums": [
      {
        "event": "Ad Design",
        "position": "3rd",
        "vertical": "Technology"
      },
      {
        "event": "Debate",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Collaging",
        "position": "3rd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Eastern Groups",
        "position": "2nd",
        "vertical": "Social & Cultural"
      },
      {
        "event": "Postering",
        "position": "3rd",
        "vertical": "Social & Cultural"
      }
    ],
    "sports": [],
    "cultural": [
      "Debate — Third",
      "Collaging — Third",
      "Eastern Groups — Runners-up",
      "Postering — Third"
    ],
    "technical": [
      "Ad Design — Third"
    ]
  }
]
