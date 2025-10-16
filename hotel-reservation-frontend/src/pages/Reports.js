// pages/Reports.js
import React, { useState } from 'react';
import { reportAPI } from '../services/api';
import './Reports.css';

const Reports = () => {
  const [reportType, setReportType] = useState('booking');
  const [dateRange, setDateRange] = useState({
    fromDate: '',
    toDate: ''
  });
  const [reportData, setReportData] = useState(null);
  const [revenue, setRevenue] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      let data;
      switch (reportType) {
        case 'booking':
          data = await reportAPI.generateBookingReport(dateRange.fromDate, dateRange.toDate);
          setReportData(data);
          break;
        case 'overall':
          data = await reportAPI.generateOverallReport();
          setReportData(data);
          break;
        case 'revenue':
          data = await reportAPI.getTotalRevenue(dateRange.fromDate, dateRange.toDate);
          setRevenue(data);
          break;
        default:
          break;
      }
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating report');
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (field, value) => {
    setDateRange(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="reports-page">
      <h1>Reports Dashboard</h1>
      
      <div className="report-controls">
        <div className="form-group">
          <label>Report Type:</label>
          <select 
            value={reportType} 
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="booking">Booking Report</option>
            <option value="overall">Overall Report</option>
            <option value="revenue">Revenue Report</option>
          </select>
        </div>

        {(reportType === 'booking' || reportType === 'revenue') && (
          <div className="date-range">
            <div className="form-group">
              <label>From Date:</label>
              <input 
                type="date" 
                value={dateRange.fromDate}
                onChange={(e) => handleDateChange('fromDate', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>To Date:</label>
              <input 
                type="date" 
                value={dateRange.toDate}
                onChange={(e) => handleDateChange('toDate', e.target.value)}
              />
            </div>
          </div>
        )}

        <button 
          onClick={handleGenerateReport} 
          disabled={loading}
          className="generate-btn"
        >
          {loading ? 'Generating...' : 'Generate Report'}
        </button>
      </div>

      <div className="report-results">
        {reportType === 'revenue' && revenue !== null && (
          <div className="revenue-report">
            <h3>Total Revenue</h3>
            <div className="revenue-amount">${revenue}</div>
            <p>Period: {dateRange.fromDate || 'Last 30 days'} to {dateRange.toDate || 'Today'}</p>
          </div>
        )}

        {reportType !== 'revenue' && reportData && (
          <div className="report-data">
            <h3>Report Data</h3>
            <pre>{JSON.stringify(reportData, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;