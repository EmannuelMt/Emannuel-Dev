import React from 'react';
import PropTypes from 'prop-types';
import './NotificationPanel.css';

export default function NotificationPanel({ modal }) {
  const notifications = [
    { id: 1, title: 'Novo projeto', message: 'Orçamento solicitado para landing page premium.' },
    { id: 2, title: 'Contato recebido', message: 'Maria Santos entrou em contato via formulário.' },
    { id: 3, title: 'Atualização do portfólio', message: 'Novo projeto adicionado à galeria de trabalhos.' }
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
