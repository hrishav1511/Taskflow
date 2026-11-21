package TaskFlow.service;


import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.UUID;

@Service 
public class JWTService {

    public final SecretKey signingKey;
    public final long expirationTime;

    public JWTService(
        @Value ("${app.jwt.secret}")String secret , 
        @Value ("${app.jwt.expiration-ms}")  long expirationTime){
        this.signingKey=Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret));
        this.expirationTime=expirationTime;
    }

    public String generateToken(UUID userid){
        Date now = new Date();
        Date expiryDate = new Date(now.getTime()+expirationTime);
        return Jwts.builder().subject(userid.toString()).issuedAt(now).expiration(expiryDate).signWith(signingKey, Jwts.SIG.HS256).compact();
    }
    
}
