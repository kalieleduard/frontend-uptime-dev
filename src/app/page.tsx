'use client';
import dynamic from 'next/dynamic';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
const PreventiveMaintenance = dynamic(
  () => import('@/pages/preventiveMaintenance'),
  {
    ssr: false,
  }
);
const MyAppointments = dynamic(() => import('@/pages/myAppointments'), {
  ssr: false,
});

const Home = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PreventiveMaintenance />} />
        <Route path="/meus-agendamentos" element={<MyAppointments />} />
      </Routes>
    </Router>
  );
};

export default Home;
