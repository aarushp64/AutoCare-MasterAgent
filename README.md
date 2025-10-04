## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- pip and npm

### Backend Setup
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Pushing to GitHub
------------------

I cannot push to your GitHub automatically. To publish this repo:

```
git init
git add .
git commit -m "Initial import: AutoCare MasterAgent"
git branch -M main
git remote add origin https://github.com/your-username/your-repo.git
git push -u origin main
```
# 🚗 AutoCare MasterAgent

An Agentic AI platform for predictive vehicle maintenance and autonomous service orchestration. The system uses a Master Agent to coordinate specialized Worker Agents for real-time monitoring, failure prediction, customer engagement, and manufacturing feedback.

## 🌟 Key Features

- **Predictive Maintenance**: AI-powered failure prediction using telematics data
- **Voice-First Engagement**: Autonomous customer outreach with persuasive voice agents
- **Smart Scheduling**: Automated service center booking and optimization
- **Manufacturing Feedback**: RCA/CAPA insights for continuous quality improvement
- **UEBA Security**: Real-time monitoring of AI agent behavior for security
- **Synthetic Data**: Complete demo environment with mock vehicle data

## 🏗️ Architecture

### Master Agent (Orchestrator)
- Coordinates all Worker Agents
- Ensures security compliance via UEBA
- Manages end-to-end workflows

### Worker Agents
- **Data Analysis Agent**: Monitors telematics and detects anomalies
- **Diagnosis Agent**: Predicts component failures with ML models
- **Customer Engagement Agent**: Voice-first customer outreach
- **Scheduling Agent**: Books and manages service appointments
- **Feedback Agent**: Collects post-service customer feedback
- **Manufacturing Insights Agent**: Generates RCA/CAPA insights

### Security Layer (UEBA)
- Monitors agent behavior patterns
- Detects unauthorized actions
- Provides security alerts and compliance reporting

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- pip and npm

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📊 Demo Workflow

1. **Vehicle Monitoring**: View real-time vehicle health in the dashboard
2. **Anomaly Detection**: Check detected issues and their severity
3. **Diagnosis**: Run AI-powered failure prediction for specific vehicles
4. **Customer Engagement**: Simulate voice agent outreach and booking
5. **Service Scheduling**: Book and manage service appointments
6. **Feedback Collection**: View customer satisfaction and ratings
7. **Security Monitoring**: Monitor UEBA alerts and agent behavior

## 🔧 API Endpoints

### Core Endpoints
- `GET /api/vehicles` - Get all vehicles and health status
- `GET /api/anomalies` - Get detected anomalies
- `GET /api/run-diagnosis/{vehicle_id}` - Trigger diagnosis workflow
- `GET /api/appointments` - Get service appointments
- `POST /api/appointments` - Book new appointment
- `GET /api/feedback` - Get customer feedback
- `GET /api/ueba` - Get security alerts and logs

### Dashboard
- `GET /api/dashboard` - Get comprehensive dashboard data

## 🎯 Use Cases

### 1. Urgent Breakdown Prevention
- Data Analysis detects engine overheating
- Diagnosis predicts alternator failure in 3 days
- Customer Engagement calls owner proactively
- Scheduling books immediate service slot

### 2. Routine Maintenance
- System detects 10,000km service milestone
- Customer Engagement sends maintenance reminder
- Scheduling books convenient time slot
- Feedback collects service satisfaction

### 3. Manufacturing Quality Loop
- Multiple failures detected in same component
- Manufacturing Insights identifies design issue
- RCA/CAPA data sent to OEM engineering
- Design improvements implemented

## 🛡️ Security Features

- **UEBA Monitoring**: Continuous agent behavior analysis
- **Anomaly Detection**: Unauthorized action prevention
- **Audit Logging**: Complete activity tracking
- **Compliance**: Built-in security controls

## 📈 Business Impact

### For Customers
- Zero unexpected breakdowns
- Proactive maintenance scheduling
- Voice-first convenient engagement
- Transparent AI explanations

### For Service Centers
- Optimized resource allocation
- Predictable demand forecasting
- Higher customer satisfaction
- Reduced no-shows

### For Manufacturers
- Continuous quality improvement
- Data-driven design decisions
- Reduced warranty costs
- Faster defect resolution

## 🔮 Future Enhancements

- **Fleet Management**: Scale to 100+ vehicles
- **EV Integration**: Battery health prediction
- **Insurance Integration**: Usage-based premiums
- **AR/VR Repairs**: AI-guided technician assistance
- **Cross-OEM Collaboration**: Industry-wide defect sharing

## 🏆 Hackathon Demo

This project is designed for hackathon demonstrations with:
- Complete synthetic data environment
- Real-time agent orchestration
- Interactive web dashboard
- Security monitoring showcase
- End-to-end workflow simulation

## 📝 Technical Stack

### Backend
- **FastAPI**: REST API framework
- **Python**: Agent orchestration
- **JSON**: Data storage
- **Uvicorn**: ASGI server

### Frontend
- **React**: User interface
- **Axios**: API communication
- **React Router**: Navigation
- **CSS Grid**: Responsive layout

### AI/ML
- **Anomaly Detection**: Threshold-based + statistical
- **Failure Prediction**: Rule-based + ML models
- **UEBA**: Behavioral analysis
- **Synthetic Data**: Realistic vehicle simulation

## 🤝 Contributing

This is a hackathon project designed for demonstration purposes. For production deployment, additional considerations include:
- Real vehicle integration
- Production-grade security
- Scalable infrastructure
- Compliance frameworks

## 📄 License

MIT License - See LICENSE file for details

---

**AutoCare MasterAgent** - Making vehicle maintenance predictive, autonomous, and customer-friendly through AI orchestration.
