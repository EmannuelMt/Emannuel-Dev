import React from 'react';
import PropTypes from 'prop-types';
import './NotificationPanel.css';

export default function NotificationPanel({ modal }) {
  const notifications = [
    { id: 1, title: 'Alerta de rota', message: 'Trânsito intenso na Rodovia BR-101.' },
    { id: 2, title: 'Novo motorista', message: 'João Silva foi registrado com sucesso.' },
    { id: 3, title: 'Relatório pronto', message: 'Relatório semanal disponível para download.' }
  ];

  return (
    <div className={`notification-panel ${modal ? 'modal' : ''}`} role="dialog" aria-label="Painel de notificações">
      <div className="notification-panel-header">
        <h3>Notificações</h3>
      </div>

      <div className="notification-list">
        {notifications.map(n => (
          <div key={n.id} className="notification-item">
            <div className="notification-item-title">{n.title}</div>
            <div className="notification-item-message">{n.message}</div>
          </div>
        ))}
      </div>

      <div className="notification-panel-footer">
        <button className="notification-clear">Marcar todas como lidas</button>
      </div>
    </div>
  );
}

NotificationPanel.propTypes = {
  modal: PropTypes.bool
};

NotificationPanel.defaultProps = {
  modal: false
};
