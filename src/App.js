import React, { useState, useEffect } from 'react';
import { PlusCircle, Trash2, Calendar, Clock, TrendingUp, Award, BarChart3 } from 'lucide-react';
import './App.css';

function App() {
  const [exercises, setExercises] = useState([]);
  const [formData, setFormData] = useState({
    type: '',
    date: '',
    startTime: '',
    endTime: '',
    minutes: 0
  });

  useEffect(() => {
    const saved = localStorage.getItem('exercises');
    if (saved) {
      setExercises(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('exercises', JSON.stringify(exercises));
  }, [exercises]);

  const handleSubmit = () => {
    if (!formData.type || !formData.date || !formData.startTime || !formData.endTime) {
      alert('الرجاء ملء جميع الحقول');
      return;
    }

    const newExercise = {
      id: Date.now(),
      ...formData
    };

    setExercises([...exercises, newExercise]);
    setFormData({
      type: '',
      date: '',
      startTime: '',
      endTime: '',
      minutes: 0
    });
  };

  const deleteExercise = (id) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  const calculateMinutes = () => {
    if (formData.startTime && formData.endTime) {
      const start = new Date(`2000-01-01T${formData.startTime}`);
      const end = new Date(`2000-01-01T${formData.endTime}`);
      const diff = (end - start) / 1000 / 60;
      setFormData({ ...formData, minutes: diff > 0 ? diff : 0 });
    }
  };

  useEffect(() => {
    calculateMinutes();
  }, [formData.startTime, formData.endTime]);

  const completedExercises = exercises.length;
  const totalMinutes = exercises.reduce((sum, ex) => sum + ex.minutes, 0);
  const avgMinutesPerDay = exercises.length > 0 ? (totalMinutes / exercises.length).toFixed(1) : 0;

  const exercisesByType = exercises.reduce((acc, ex) => {
    acc[ex.type] = (acc[ex.type] || 0) + ex.minutes;
    return acc;
  }, {});

  const mostDayExercises = exercises.reduce((acc, ex) => {
    acc[ex.date] = (acc[ex.date] || 0) + 1;
    return acc;
  }, {});

  const maxDay = Object.entries(mostDayExercises).sort((a, b) => b[1] - a[1])[0];
  const minDay = Object.entries(mostDayExercises).sort((a, b) => a[1] - b[1])[0];

  return (
    <div className="app">
      <header className="header">
        <Award className="header-icon" size={40} />
        <h1>برنامج إدارة التمارين الرياضية</h1>
        <p className="subtitle">تتبع تمارينك اليومية بسهولة واحترافية</p>
      </header>

      <div className="container">
        <div className="card form-card">
          <h2 className="card-title">
            <PlusCircle size={24} />
            تسجيل تمرين جديد
          </h2>

          <div className="form">
            <div className="form-group">
              <label>نوع التمرين</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="">اختر نوع التمرين</option>
                <option value="المشي">المشي</option>
                <option value="الجري">الجري</option>
                <option value="السباحة">السباحة</option>
                <option value="ركوب الدراجة">ركوب الدراجة</option>
                <option value="تمارين القوة">تمارين القوة</option>
                <option value="اليوغا">اليوغا</option>
                <option value="أخرى">أخرى</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>التاريخ</label>
                <div className="input-with-icon">
                  <Calendar size={18} />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>وقت البدء</label>
                <div className="input-with-icon">
                  <Clock size={18} />
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>وقت الانتهاء</label>
                <div className="input-with-icon">
                  <Clock size={18} />
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="duration-display">
              <TrendingUp size={20} />
              <span>المدة: {formData.minutes} دقيقة</span>
            </div>

            <button onClick={handleSubmit} className="btn-primary">
              <PlusCircle size={20} />
              إضافة التمرين
            </button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <Award size={24} />
            </div>
            <div className="stat-content">
              <h3>إجمالي التمارين</h3>
              <p className="stat-value">{completedExercises}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <Clock size={24} />
            </div>
            <div className="stat-content">
              <h3>إجمالي الدقائق</h3>
              <p className="stat-value">{totalMinutes}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <TrendingUp size={24} />
            </div>
            <div className="stat-content">
              <h3>متوسط الدقائق/اليوم</h3>
              <p className="stat-value">{avgMinutesPerDay}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <BarChart3 size={24} />
            </div>
            <div className="stat-content">
              <h3>أكثر نشاط</h3>
              <p className="stat-value-small">
                {Object.keys(exercisesByType).length > 0
                  ? Object.entries(exercisesByType).sort((a, b) => b[1] - a[1])[0][0]
                  : 'لا يوجد'}
              </p>
            </div>
          </div>
        </div>

        {maxDay && (
          <div className="performance-cards">
            <div className="performance-card max">
              <h3>أكثر يوم نشاطًا</h3>
              <p className="performance-date">{maxDay[0]}</p>
              <p className="performance-count">{maxDay[1]} تمرين</p>
            </div>
            {minDay && (
              <div className="performance-card min">
                <h3>أقل يوم نشاطًا</h3>
                <p className="performance-date">{minDay[0]}</p>
                <p className="performance-count">{minDay[1]} تمرين</p>
              </div>
            )}
          </div>
        )}

        <div className="card">
          <h2 className="card-title">
            <Calendar size={24} />
            سجل التمارين ({exercises.length})
          </h2>

          {exercises.length === 0 ? (
            <div className="empty-state">
              <Award size={64} opacity={0.3} />
              <p>لم تقم بتسجيل أي تمارين بعد</p>
              <p className="empty-subtitle">ابدأ بإضافة تمرينك الأول!</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="exercises-table">
                <thead>
                  <tr>
                    <th>نوع التمرين</th>
                    <th>التاريخ</th>
                    <th>وقت البدء</th>
                    <th>وقت الانتهاء</th>
                    <th>المدة (دقيقة)</th>
                    <th>حذف</th>
                  </tr>
                </thead>
                <tbody>
                  {exercises.map((exercise) => (
                    <tr key={exercise.id}>
                      <td>
                        <span className="exercise-type">{exercise.type}</span>
                      </td>
                      <td>{exercise.date}</td>
                      <td>{exercise.startTime}</td>
                      <td>{exercise.endTime}</td>
                      <td>
                        <span className="duration-badge">{exercise.minutes}</span>
                      </td>
                      <td>
                        <button
                          onClick={() => deleteExercise(exercise.id)}
                          className="btn-delete"
                          title="حذف التمرين"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {Object.keys(exercisesByType).length > 0 && (
          <div className="card">
            <h2 className="card-title">
              <BarChart3 size={24} />
              توزيع الدقائق حسب نوع التمرين
            </h2>
            <div className="chart-container">
              {Object.entries(exercisesByType)
                .sort((a, b) => b[1] - a[1])
                .map(([type, minutes]) => (
                  <div key={type} className="chart-bar">
                    <div className="chart-label">
                      <span>{type}</span>
                      <span className="chart-value">{minutes} دقيقة</span>
                    </div>
                    <div className="chart-bar-bg">
                      <div
                        className="chart-bar-fill"
                        style={{
                          width: `${(minutes / Math.max(...Object.values(exercisesByType))) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      <footer className="footer">
        <p>برنامج إدارة التمارين الرياضية - تصميم احترافي باللغة العربية</p>
      </footer>
    </div>
  );
}

export default App;