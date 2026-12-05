package com.netcomp.back_main.analytics.event.service;

import com.netcomp.back_main.analytics.event.api.request.PublicEventCreateRequest;
import com.netcomp.back_main.analytics.event.domain.Event;
import com.netcomp.back_main.analytics.event.repository.EventRepository;
import org.springframework.stereotype.Service;
import com.netcomp.back_main.users.user.repository.UserRepository;
import java.util.UUID;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PublicEventService {

    // Constants

    // Dependencies
    private final EventRepository eventRepository;
    private final UserRepository users;

    // Constructor
    public PublicEventService(EventRepository eventRepository, UserRepository users) {
        this.eventRepository = eventRepository;
        this.users = users;
    }

    // Public operations
    @Transactional
    public void createEvent(PublicEventCreateRequest request, UUID visitorId, UUID userId) {
        Event event = new Event(
                request.sessionId(),
                userId == null ? visitorId : userId,
                request.eventType(),
                userId == null ? null : users.getReferenceById(userId),
                request.metadata()
        );

        eventRepository.save(event);
    }

    // Private helpers
}
