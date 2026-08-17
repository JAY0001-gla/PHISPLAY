import json
with open(r'C:\Users\ril\.gemini\antigravity\brain\791c24fd-e8d1-40af-92b0-678bf700813d\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        if '"type":"USER_INPUT"' in line and 'DIGITAL ARREST' in line:
            data = json.loads(line)
            print(data.get('content', ''))
