package com.netcomp.back_main.common.config;
import com.netcomp.back_main.users.session.service.JwtService;
import com.netcomp.back_main.users.user.repository.UserRepository;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
 private final JwtService jwt;
 private final UserRepository users;
 public JwtAuthenticationFilter(JwtService jwt, UserRepository users) { this.jwt=jwt; this.users=users; }
 @Override protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain) throws ServletException, IOException {
  if (request.getCookies()!=null) for (Cookie cookie : request.getCookies()) {
   if (!"netcomp_session".equals(cookie.getName())) continue;
   try {
    var id=jwt.verify(cookie.getValue());
    users.findById(id).filter(user -> Boolean.TRUE.equals(user.getActive())).ifPresent(user -> {
     var auth=new UsernamePasswordAuthenticationToken(id, null, List.of(new SimpleGrantedAuthority(user.getRole().getCode())));
     SecurityContextHolder.getContext().setAuthentication(auth);
    });
   } catch (JwtException | IllegalArgumentException ignored) { SecurityContextHolder.clearContext(); }
   break;
  }
  chain.doFilter(request,response);
 }
}
