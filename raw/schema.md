{
  "type": "object",
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "required": [
    "hero",
    "problems",
    "solution",
    "features",
    "faq",
    "cta"
  ],
  "properties": {
    "cta": {
      "type": "object",
      "required": [
        "title",
        "description",
        "buttonText"
      ],
      "properties": {
        "title": {
          "type": "string"
        },
        "buttonText": {
          "type": "string"
        },
        "description": {
          "type": "string"
        }
      },
      "additionalProperties": false
    },
    "faq": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "question",
          "answer"
        ],
        "properties": {
          "answer": {
            "type": "string"
          },
          "question": {
            "type": "string"
          }
        },
        "additionalProperties": false
      },
      "maxItems": 6,
      "minItems": 5
    },
    "hero": {
      "type": "object",
      "required": [
        "title",
        "description"
      ],
      "properties": {
        "media": {
          "type": "object",
          "required": [
            "type",
            "url"
          ],
          "properties": {
            "url": {
              "type": "string"
            },
            "type": {
              "enum": [
                "image",
                "video"
              ],
              "type": "string"
            }
          },
          "additionalProperties": false
        },
        "title": {
          "type": "string",
          "description": "Main headline above the fold. Target keyword in first or second position. No symbols."
        },
        "description": {
          "type": "string",
          "description": "One to two sentences under the headline. Contains the target keyword and one synonym."
        }
      },
      "additionalProperties": false
    },
    "features": {
      "type": "object",
      "required": [
        "title",
        "description",
        "items"
      ],
      "properties": {
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "required": [
              "id",
              "eyebrow",
              "title",
              "description",
              "highlights"
            ],
            "properties": {
              "id": {
                "enum": [
                  "mechanical-actuation",
                  "machine-agnostic-fitment",
                  "two-hour-install",
                  "manual-operation-preserved",
                  "force-feedback-hydraulic-feel",
                  "engine-audio",
                  "remote-start-stop",
                  "multi-machine-multi-site",
                  "supervisor-takeover-safety",
                  "camera-sensor-stack",
                  "low-latency-link",
                  "los-and-nlos"
                ],
                "type": "string",
                "description": "Predefined feature ID from the inventory. Maps to a frontend image/asset."
              },
              "title": {
                "type": "string",
                "description": "Feature name for this page context, max 6 words."
              },
              "eyebrow": {
                "type": "string",
                "description": "Category label above the feature title, max 3 words."
              },
              "highlights": {
                "type": "array",
                "items": {
                  "type": "string"
                },
                "maxItems": 3,
                "minItems": 3,
                "description": "Exactly 3 short proof points, max 5 words each."
              },
              "description": {
                "type": "string",
                "description": "Feature description contextualized to the page intent, max 40 words."
              }
            },
            "additionalProperties": false
          },
          "maxItems": 5,
          "minItems": 5
        },
        "title": {
          "type": "string"
        },
        "description": {
          "type": "string"
        }
      },
      "additionalProperties": false
    },
    "problems": {
      "type": "object",
      "required": [
        "title",
        "description",
        "items"
      ],
      "properties": {
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "required": [
              "title",
              "description"
            ],
            "properties": {
              "title": {
                "type": "string"
              },
              "description": {
                "type": "string"
              }
            },
            "additionalProperties": false
          },
          "maxItems": 3,
          "minItems": 3
        },
        "title": {
          "type": "string"
        },
        "description": {
          "type": "string"
        }
      },
      "additionalProperties": false
    },
    "solution": {
      "type": "object",
      "required": [
        "title",
        "description"
      ],
      "properties": {
        "title": {
          "type": "string"
        },
        "description": {
          "type": "string"
        }
      },
      "additionalProperties": false
    }
  },
  "additionalProperties": false
}