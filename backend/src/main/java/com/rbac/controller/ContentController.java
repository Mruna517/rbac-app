package com.rbac.controller;

import com.rbac.dto.MessageResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ContentController {

    @GetMapping("/api/public")
    public MessageResponse publicContent() {

        return new MessageResponse(
                "This is public content"
        );
    }

    @PreAuthorize(
            "hasRole('USER') or hasRole('ADMIN')"
    )
    @GetMapping("/api/user")
    public MessageResponse userContent() {

        return new MessageResponse(
                "This is user content"
        );
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/api/admin")
    public MessageResponse adminContent() {

        return new MessageResponse(
                "This is admin content"
        );
    }
}