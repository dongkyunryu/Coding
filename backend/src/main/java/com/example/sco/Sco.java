package com.example.sco;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "sco")
public class Sco {
    @Id
    @Column(name = "co_cd", length = 4, nullable = false)
    private String coCd;

    @Column(name = "co_nm", length = 4, nullable = false)
    private String coNm;

    @Column(name = "usr_yn", length = 4, nullable = false)
    private String usrYn;

    public Sco() {}

    public String getCoCd() {
        return coCd;
    }

    public void setCoCd(String coCd) {
        this.coCd = coCd;
    }

    public String getCoNm() {
        return coNm;
    }

    public void setCoNm(String coNm) {
        this.coNm = coNm;
    }

    public String getUsrYn() {
        return usrYn;
    }

    public void setUsrYn(String usrYn) {
        this.usrYn = usrYn;
    }
}
