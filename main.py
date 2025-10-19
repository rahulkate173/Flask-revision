from flask import Flask, render_template, request, redirect, url_for, jsonify, session
from datetime import datetime
import json

app = Flask(__name__)
app.secret_key = 'your_secret_key_here_change_in_production'

def get_grade_letter(percentage):
    """Calculate grade letter based on percentage"""
    if percentage >= 90:
        return 'A+'
    elif percentage >= 80:
        return 'A'
    elif percentage >= 70:
        return 'B+'
    elif percentage >= 60:
        return 'B'
    elif percentage >= 50:
        return 'C+'
    elif percentage >= 40:
        return 'C'
    elif percentage >= 30:
        return 'D'
    else:
        return 'F'

@app.route('/')
def home():
    return render_template('welcome.html')

@app.route('/form')
def form():
    return render_template('index.html')

@app.route('/status/<float:score>')
def status(score):
    result = "Success ✅" if score >= 40 else "Fail ❌"
    grade = get_grade_letter(score)
    
    # Get subject scores from session
    subjects_data = session.get('subjects_data', {})
    
    # Store in history
    if 'history' not in session:
        session['history'] = []
    
    history_entry = {
        'percentage': round(score, 2),
        'result': result,
        'grade': grade,
        'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        'subjects': subjects_data
    }
    session['history'].append(history_entry)
    session.modified = True
    
    return render_template('result.html', 
                         percentage=round(score, 2), 
                         result=result, 
                         grade=grade,
                         subjects=subjects_data)

@app.route('/predict', methods=['POST'])
def predict():
    science = float(request.form['science'])
    maths = float(request.form['maths'])
    english = float(request.form['english'])
    hindi = float(request.form['hindi'])
    marathi = float(request.form['marathi'])
    
    # Store subjects data in session
    subjects_data = {
        'Science': science,
        'Maths': maths,
        'English': english,
        'Hindi': hindi,
        'Marathi': marathi
    }
    session['subjects_data'] = subjects_data

    total_score = (science + maths + english + hindi + marathi) / 5
    return redirect(url_for('status', score=total_score))

@app.route('/history')
def history():
    """Show calculation history"""
    history_data = session.get('history', [])
    return render_template('history.html', history=history_data)

@app.route('/clear-history', methods=['POST'])
def clear_history():
    """Clear calculation history"""
    session.pop('history', None)
    return jsonify({'success': True})

@app.route('/api/calculate', methods=['POST'])
def api_calculate():
    """API endpoint for real-time calculation"""
    data = request.get_json()
    scores = [float(data.get(subject, 0)) for subject in ['science', 'maths', 'english', 'hindi', 'marathi']]
    average = sum(scores) / len(scores)
    grade = get_grade_letter(average)
    
    return jsonify({
        'percentage': round(average, 2),
        'grade': grade,
        'result': 'Pass' if average >= 40 else 'Fail'
    })

if __name__ == '__main__':
    app.run(debug=True)
