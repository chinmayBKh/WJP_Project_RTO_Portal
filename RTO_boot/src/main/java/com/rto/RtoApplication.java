package com.rto;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.rto")
public class RtoApplication {
    public static void main(String[] args) {
        SpringApplication.run(RtoApplication.class, args);
    }
}
