package com.pep.controller;

import com.pep.model.MessageEntity;
import com.pep.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/messages")
public class MessageController {

    @Autowired(required = false)
    private MessageRepository messageRepository;

    // GET /api/v1/messages
    @GetMapping
    public ResponseEntity<List<MessageEntity>> getAllMessages() {
        if (messageRepository != null && messageRepository.count() > 0) {
            return ResponseEntity.ok(messageRepository.findAll());
        }
        return ResponseEntity.ok(getDefaultMessages());
    }

    // POST /api/v1/messages - Send message
    @PostMapping
    public ResponseEntity<MessageEntity> sendMessage(@RequestBody MessageEntity msg) {
        if (msg.getId() == null) {
            msg.setId("msg" + System.currentTimeMillis());
        }
        if (msg.getTimestamp() == null) {
            msg.setTimestamp(LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm")));
        }
        if (messageRepository != null) {
            MessageEntity saved = messageRepository.save(msg);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(msg);
    }

    private List<MessageEntity> getDefaultMessages() {
        return Arrays.asList(
            new MessageEntity("m1", "u2", "Prof. Rajesh Sharma", "u3", "Dear Parent, Aarav has shown a decline in Mathematics (38/100). Remedial study material has been posted.", "10:30"),
            new MessageEntity("m2", "u3", "Sunita Sharma", "u2", "Thank you Professor. We have downloaded the remedial sheet and will ensure he practices daily.", "10:45")
        );
    }
}
