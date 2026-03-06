import React from 'react';
import { Button } from 'primereact/button';
import { Badge } from 'primereact/badge';
import './EventCard.css';

const EventCard = ({ event }) => {
    const { title, description, eventDate, price, location, imageUrl, categoryName } = event;

    return (
        <div className="event-card-container glass-card">
            <div className="event-image-wrapper">
                {imageUrl ? (
                    <img src={imageUrl} alt={title} className="event-image" />
                ) : (
                    <div className="event-image-placeholder">
                        <i className="pi pi-image"></i>
                    </div>
                )}
                <Badge value={categoryName || 'General'} className="category-badge" severity="info" />
            </div>

            <div className="event-content">
                <div className="event-header">
                    <h3 className="event-title">{title}</h3>
                    <span className="event-price">${price}</span>
                </div>

                <p className="event-description">{description}</p>

                <div className="event-footer">
                    <div className="event-info">
                        <div className="info-item">
                            <i className="pi pi-calendar"></i>
                            <span>{new Date(eventDate).toLocaleDateString()}</span>
                        </div>
                        <div className="info-item">
                            <i className="pi pi-map-marker"></i>
                            <span>{location}</span>
                        </div>
                    </div>
                    
                    <Button 
                        label="View Details" 
                        icon="pi pi-arrow-right" 
                        iconPos="right"
                        className="p-button-sm buy-button"
                    />
                </div>
            </div>
        </div>
    );
};

export default EventCard;
