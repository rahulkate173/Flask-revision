from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('welcome.html')

@app.route('/form')
def form():
    return render_template('index.html')

@app.route('/status/<float:score>')
def status(score):
    result = "Success ✅" if score >= 40 else "Fail ❌"
    return render_template('result.html', percentage=round(score, 2), result=result)

@app.route('/predict', methods=['POST'])
def predict():
    science = float(request.form['science'])
    maths = float(request.form['maths'])
    english = float(request.form['english'])
    hindi = float(request.form['hindi'])
    marathi = float(request.form['marathi'])

    total_score = (science + maths + english + hindi + marathi) / 5
    return redirect(url_for('status', score=total_score))

if __name__ == '__main__':
    app.run(debug=True)
