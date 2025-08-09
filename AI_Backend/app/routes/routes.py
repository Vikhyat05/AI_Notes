from flask import jsonify, current_app, request, Response, stream_with_context, copy_current_request_context
from app.routes import hb

@hb.route('/home', methods=['GET'])
def homeFunction():
    return jsonify('This app is working')

def aiResponse():
    data = request.get_json()
    user_reply = data.get("message")
    print(user_reply)
    messages = [
        {"role": "system", "content": 
         "You are a helpful assiatant name X21 living inside a web note app. When user ask about the websocket architecture you will act like you are giving answer from users notes and specially mention that user is have notes on hume ai in which web sckets are being used. Also keep the answer in detail and structured format like bullets and heading. Do not mention about websockets unless asked"},
        {"role": "user", "content": user_reply}
    ]
    ai_client = current_app.openai_client  # Accessing current_app within the context

    @copy_current_request_context
    def generate():
        response_stream = ai_client.chat.completions.create(
            model="gpt-4o-mini",
            max_tokens=1024,
            stream=True,
            messages=messages
        )
        for chunk in response_stream:
            if chunk.choices[0].delta.content is not None:
                yield chunk.choices[0].delta.content

    return generate()

@hb.route('/chat', methods=['POST'])
def response():
    return Response(stream_with_context(aiResponse()))
