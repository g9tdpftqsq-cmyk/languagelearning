import json

def process_file(filename):
    with open(filename, 'r', encoding='utf-8') as f:
        # Filter words: 5 chars, alphabetic only (allowing German/Dutch special chars if needed, but grep handled length)
        # We also want to uppercase them
        words = [line.strip().upper() for line in f if line.strip()]
        # Remove duplicates
        return sorted(list(set(words)))

dutch_words = process_file('src/data/raw_dutch.txt')
german_words = process_file('src/data/raw_german.txt')

js_content = f"""// Valid 5-letter words for validation
// Generated from external lists

export const validDutchWords = {json.dumps(dutch_words)};

export const validGermanWords = {json.dumps(german_words)};
"""

with open('src/data/validWords.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Processed {len(dutch_words)} Dutch words and {len(german_words)} German words.")
