package handlers

import (
    "contactlist/db"
    "contactlist/models"
    "contactlist/utils"
    "encoding/json"
    "net/http"

    "golang.org/x/crypto/bcrypt"
)

// Register (unchanged)
func Register(w http.ResponseWriter, r *http.Request) {

    var user models.User
    json.NewDecoder(r.Body).Decode(&user)

    hashedPassword, _ := bcrypt.GenerateFromPassword([]byte(user.Password), bcrypt.DefaultCost)
    user.Password = string(hashedPassword)

    if err := db.DB.Create(&user).Error; err != nil {
        http.Error(w, err.Error(), 400)
        return
    }

    json.NewEncoder(w).Encode(map[string]string{
        "message": "User registered",
    })
}

// UPDATED LOGIN (return 2 tokens)
func Login(w http.ResponseWriter, r *http.Request) {

    var input models.User
    json.NewDecoder(r.Body).Decode(&input)

    var user models.User

    if err := db.DB.Where("email = ?", input.Email).First(&user).Error; err != nil {
        http.Error(w, "Invalid email or password", 401)
        return
    }

    if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(input.Password)); err != nil {
        http.Error(w, "Invalid email or password", 401)
        return
    }

    // Generate tokens
    accessToken, _ := utils.GenerateToken(int(user.ID))
    refreshToken, _ := utils.GenerateRefreshToken(int(user.ID))

    json.NewEncoder(w).Encode(map[string]string{
        "access_token":  accessToken,
        "refresh_token": refreshToken,
    })
}

// NEW Refresh Token API
func RefreshToken(w http.ResponseWriter, r *http.Request) {

    var body struct {
        RefreshToken string `json:"refresh_token"`
    }

    json.NewDecoder(r.Body).Decode(&body)

    claims, err := utils.ValidateToken(body.RefreshToken)
    if err != nil {
        http.Error(w, "Invalid refresh token", 401)
        return
    }

    newAccessToken, err := utils.GenerateToken(claims.UserID)
    if err != nil {
        http.Error(w, "Token error", 500)
        return
    }

    json.NewEncoder(w).Encode(map[string]string{
        "access_token": newAccessToken,
    })
}

// Logout (unchanged)
func Logout(w http.ResponseWriter, r *http.Request) {
    json.NewEncoder(w).Encode(map[string]string{
        "message": "Logout success",
    })
}
