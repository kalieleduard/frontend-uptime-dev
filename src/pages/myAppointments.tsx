'use client';
import React, { useState } from 'react';
import Page from '@/components/templates/Page';

const MyAppointments = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="mySchedule">
      <Page>
        <div
          className="min-h-screen w-full
       flex justify-center"
        >
          <div className="w-full bg-white">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Etapa {currentStep} de 4
              </h2>
              <p className="text-sm text-gray-600">
                Preencha as informações abaixo.
              </p>
            </div>

            {/* Renderização condicional do conteúdo de cada step */}
            <div className="mb-6">
              {currentStep === 1 && (
                <div>
                  <label className="block text-gray-700 text-sm mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Digite seu nome"
                  />
                </div>
              )}
              {currentStep === 2 && (
                <div>
                  <label className="block text-gray-700 text-sm mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Digite seu email"
                  />
                </div>
              )}
              {currentStep === 3 && (
                <div>
                  <label className="block text-gray-700 text-sm mb-2">
                    Senha
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Digite sua senha"
                  />
                </div>
              )}
              {currentStep === 4 && (
                <div>
                  <h3 className="text-gray-800 text-lg font-semibold mb-4">
                    Confirmação
                  </h3>
                  <p className="text-gray-700">
                    Verifique suas informações antes de enviar.
                  </p>
                </div>
              )}
            </div>

            {/* Botões de navegação */}
            <div className="flex justify-between">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  currentStep === 1
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Voltar
              </button>
              {currentStep < 4 ? (
                <button
                  onClick={nextStep}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Avançar
                </button>
              ) : (
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                  Enviar
                </button>
              )}
            </div>
          </div>
        </div>
      </Page>
    </div>
  );
};

export default MyAppointments;
