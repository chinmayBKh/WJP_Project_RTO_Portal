package com.rto.security;

import jakarta.servlet.http.HttpServletResponse;
import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    public SecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(request -> {
                CorsConfiguration config = new CorsConfiguration();
                config.setAllowedOrigins(List.of("*"));
                config.setAllowedMethods(List.of("GET","POST","PUT","DELETE"));
                config.setAllowedHeaders(List.of("Authorization","Content-Type"));
                return config;
            }))

            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            .authorizeHttpRequests(auth -> auth

                .requestMatchers(
                        "/",
                        "/api/users/register",
                        "/api/users/login",

                        "/api/officer/login",
                        "/api/officer/register",

                        "/api/admin/register",
                        "/api/admin/login",

                        "/api/appointments/**",
                        
                        "/swagger-ui/**",
                        "/v3/api-docs/**"
                ).permitAll()

                // ADMIN
                .requestMatchers("/api/admin/**").hasRole("admin")
                .requestMatchers("/api/users/all").hasRole("admin")

                // OFFICER
                .requestMatchers("/api/officer/**").hasRole("officer")
                .requestMatchers("/api/vehicle/status/**").hasRole("officer")

                // CITIZEN
                .requestMatchers("/api/users/*/password").hasRole("citizen")
                .requestMatchers("/api/users/*/upload/**").hasRole("citizen")
                .requestMatchers("/api/documents/upload/**").hasRole("citizen")
                .requestMatchers("/api/payments/**").hasRole("citizen")


                // LICENSE
                .requestMatchers("/api/license/apply").hasRole("citizen")
                .requestMatchers("/api/license/payment/update/**").hasRole("citizen")
                .requestMatchers("/api/license/*/status").hasRole("officer")
                .requestMatchers("/api/license/**").authenticated()

                // Authenticate others
                .requestMatchers("/api/vehicle/apply").hasRole("citizen")
                .requestMatchers("/api/vehicle/**").authenticated()
                .requestMatchers("/api/users/*").authenticated()                
                .requestMatchers("/api/documents/**").authenticated()
               


                .anyRequest().authenticated()
            )

            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable())

            .exceptionHandling(ex -> ex
                .authenticationEntryPoint((req, res, exx) ->
                        res.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Unauthorized")
                )
            );

        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) 
            throws Exception {
        return config.getAuthenticationManager();
    }
}
